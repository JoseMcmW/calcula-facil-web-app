import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64, mimeType } = body;

    if (!imageBase64) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Validar que la API key esté configurada
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { 
          error: 'Gemini API key no configurada',
          message: 'Por favor agrega GEMINI_API_KEY a tu archivo .env.local\n\n1. Ve a https://aistudio.google.com/app/apikey\n2. Crea una API key gratis\n3. Agrégala a .env.local'
        },
        { status: 500 }
      );
    }

    console.log('🤖 Iniciando análisis con Gemini AI...');

    // Inicializar Gemini con modelo 2.5 Flash (según documentación oficial)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Prompt detallado para extraer items de la factura
    const prompt = `Analiza esta imagen de factura y extrae TODOS los items con sus precios.

INSTRUCCIONES IMPORTANTES:
1. Extrae CADA item individual con su nombre y precio
2. Si un item tiene cantidad mayor a 1 (ej: "2x Coca Cola 6.00"), divide el precio entre la cantidad y crea items separados
3. Ignora totales, subtotales, impuestos, IVA, propinas, formas de pago
4. Devuelve SOLO un JSON válido, sin markdown, sin explicaciones

FORMATO DE RESPUESTA (JSON):
{
  "items": [
    {
      "name": "Nombre del item",
      "price": 10.50,
      "quantity": 1
    }
  ],
  "total": 50.00,
  "currency": "USD"
}

EJEMPLOS:

Entrada: "Pizza Napolitana 1x 15.99"
Salida: { "name": "Pizza Napolitana", "price": 15.99, "quantity": 1 }

Entrada: "3x Coca Cola 6.00"
Salida: 3 items separados de { "name": "Coca Cola", "price": 2.00, "quantity": 1 }

Ahora analiza la factura:`;

    // Llamar a Gemini con la imagen
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageBase64,
          mimeType: mimeType || 'image/jpeg'
        }
      }
    ]);

    const response = await result.response;
    const text = response.text();

    console.log('📄 Respuesta de Gemini:', text);

    // Parsear JSON de la respuesta
    // Gemini a veces devuelve con ```json ... ```, hay que limpiarlo
    let jsonText = text.trim();
    
    // Remover markdown code blocks si existen
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '').trim();
    }

    let parsedData;
    try {
      parsedData = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('❌ Error parseando JSON:', parseError);
      console.error('Texto recibido:', jsonText);
      
      return NextResponse.json(
        { 
          error: 'Error al procesar respuesta',
          message: 'La IA devolvió una respuesta que no pudo ser procesada. Intenta con otra imagen o agrega los items manualmente.',
          details: 'JSON parsing failed'
        },
        { status: 422 }
      );
    }

    // Validar estructura
    if (!parsedData.items || !Array.isArray(parsedData.items)) {
      return NextResponse.json(
        { 
          error: 'No se encontraron items',
          message: 'No se detectaron items en la factura. Asegúrate de que la imagen sea clara y contenga items con precios.',
          details: 'Invalid response structure'
        },
        { status: 422 }
      );
    }

    // Procesar items: Si quantity > 1, crear items separados
    const processedItems: any[] = [];
    let itemIdCounter = 0;

    parsedData.items.forEach((item: any) => {
      const quantity = item.quantity || 1;
      const totalPrice = item.price || 0;
      const pricePerUnit = quantity > 1 ? totalPrice / quantity : totalPrice;

      if (quantity > 1) {
        // Crear múltiples items
        for (let i = 0; i < quantity; i++) {
          processedItems.push({
            id: `item-${itemIdCounter}-${i}-${Date.now()}`,
            name: item.name,
            price: Number(pricePerUnit.toFixed(2)),
            quantity: 1,
            isEdited: false,
          });
        }
      } else {
        // Item único
        processedItems.push({
          id: `item-${itemIdCounter}-${Date.now()}`,
          name: item.name,
          price: Number(totalPrice.toFixed(2)),
          quantity: 1,
          isEdited: false,
        });
      }

      itemIdCounter++;
    });

    // Validar que se procesaron items
    if (processedItems.length === 0) {
      return NextResponse.json(
        { 
          error: 'No se encontraron items válidos',
          message: 'No se pudieron extraer items con precios válidos de la factura. Verifica que la imagen sea clara.',
          details: 'No valid items after processing'
        },
        { status: 422 }
      );
    }

    // Calcular total
    const calculatedTotal = processedItems.reduce((sum, item) => sum + item.price, 0);

    // Construir respuesta
    const receipt = {
      id: `receipt-${Date.now()}`,
      items: processedItems,
      totalAmount: Number(calculatedTotal.toFixed(2)),
      currency: parsedData.currency || 'USD',
      merchantName: 'Desconocido',
      date: new Date().toISOString().split('T')[0],
      confidence: 0.95, // Gemini es muy confiable
    };

    console.log('✅ Factura procesada:', {
      itemsDetected: processedItems.length,
      total: receipt.totalAmount
    });

    return NextResponse.json({
      success: true,
      receipt,
      message: `🤖 IA detectó ${processedItems.length} items correctamente (Total: $${calculatedTotal.toFixed(2)})`
    });

  } catch (error: any) {
    console.error('❌ Error en análisis con Gemini:', error);
    
    // Error de API key
    if (error.message?.includes('API key')) {
      return NextResponse.json(
        { 
          error: 'API key inválida',
          message: 'Tu API key de Gemini es inválida o expiró. Genera una nueva en https://aistudio.google.com/app/apikey',
          details: error.message 
        },
        { status: 401 }
      );
    }

    // Error de quota
    if (error.message?.includes('quota') || error.message?.includes('rate limit')) {
      return NextResponse.json(
        { 
          error: 'Límite de requests excedido',
          message: 'Has alcanzado el límite de requests gratuitos de Gemini (60/minuto). Espera un momento y vuelve a intentar.',
          details: error.message 
        },
        { status: 429 }
      );
    }

    // Error genérico
    return NextResponse.json(
      { 
        error: 'Error al analizar factura',
        message: 'Ocurrió un error con Gemini AI. Por favor intenta de nuevo o agrega los items manualmente.',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
