/**
 * ============================================================================
 * BASE DE DATOS MAESTRA Y MOTOR DE COSTEO - AMANTE RESTAURANTE (2026)
 * ============================================================================
 * Este módulo contiene toda la base de datos y lógica financiera de Amante Restaurante:
 * 1. DATOS_INICIALES:
 *    - 80 Ingredientes e insumos con precios de proveedor, gramajes y costo unitario.
 *    - 5 Jugos naturales + Limonada de Panela (lote 40 vasos y vaso de 350ml).
 *    - Nómina base por turno, renta del local (.000), servicios públicos y gastos extras.
 *    - Precios de venta (PVP) de Almuerzo Corriente (.000), 14 Especiales (.000) y 4 Ejecutivos (-).
 * 2. calcularModeloCompleto():
 *    - Calcula dinámicamente las 10 subrecetas base, los 11 principios oficiales (140g),
 *      las 8 sopas oficiales (250ml), las 4 opciones de arroz (110g), las 4 ensaladas (60g),
 *      los 14 platos especiales, los 4 ejecutivos y el punto de equilibrio.
 * 3. obtenerCatalogo42Proteinas(modelo):
 *    - Catálogo oficial de las 42 preparaciones de proteína (Res, Cerdo y Pollo - 100g) para Almuerzo Corriente.
 * 4. AUDITORIA_DATA ( más COMPRAS_SEMANA_1..4 ):
 *    - Base de datos histórica real sincronizada con Notion (Restaurante Amante's Space):
 *      * Octubre 2026 completo (23 jornadas reales, 785 platos, ventas, compras y nómina diaria).
 *      * Noviembre 2026 actualizado al 22.11.2026 (Semanas 1, 2 y 3 cerradas + Pre-Semana 4: 16 jornadas, 669 platos, 101 facturas de compra y 16 turnos de nómina).
 * ============================================================================
 */

    const DATOS_INICIALES = {
      ingredientes: [
        { id: "ING-01", cat: "Abarrotes", nombre: "ARROZ", ref: "ARROZ FLORHUILA @ (Factura 2)", precio: 42950, cant: 12500, und: "GR", notas: "Arroba = 12.5 kg ($3,44/g)" },
        { id: "ING-02", cat: "Verduras", nombre: "CEBOLLA LARGA", ref: "El Nevado 03/12: 3 lb tallo = $3.900 ($1.300/lb)", precio: 2600, cant: 1000, und: "GR", notas: "Actualizado factura El Nevado 03/12: $2.600/kg ($2,60/g)" },
        { id: "ING-03", cat: "Verduras", nombre: "TOMATE", ref: "SurAbastos El Nevado: 4 lb hogo + 5 unds ensalada = $8.500", precio: 2833, cant: 1000, und: "GR", notas: "Bajó de $4.900-$5.700/kg (Cinco Menos) a $2.833/kg en SurAbastos" },
        { id: "ING-04", cat: "Verduras", nombre: "AJO", ref: "SurAbastos El Nevado: 1 lb (500g) = $4.000 ($8.000/kg)", precio: 8000, cant: 1000, und: "GR", notas: "Bajó de $9.501-$10.000/kg (Cinco Menos) a $8.000/kg en SurAbastos" },
        { id: "ING-05", cat: "Abarrotes", nombre: "ACEITE", ref: "BIDÓN ACEITE 20L / 20.000ML ($110.000)", precio: 110000, cant: 20000, und: "ML", notas: "Bidón 20L = $110.000 ($5,50/ml — ahorro del 19.3% vs $6,82/ml en 3L)" },
        { id: "ING-06", cat: "Abarrotes", nombre: "SAL", ref: "SAL REFISAL 1000G (Factura Mercaneiva EB501105)", precio: 2850, cant: 1000, und: "GR", notas: "Factura Mercaneiva 1kg = $2.850 ($2,85/g)" },
        { id: "ING-07", cat: "Liquidos", nombre: "AGUA", ref: "Botellón de agua potable 20L ($6.000 / 20.000 ml)", precio: 6000, cant: 20000, und: "ML", notas: "Botellón 20 Litros = 20.000 ml ($0,30/ml • $300/L)" },
        { id: "ING-08", cat: "Salsas", nombre: "SOJA", ref: "Salsa Soya x 3.000 cc Differ (Factura 3)", precio: 20300, cant: 3000, und: "ML", notas: "Total con IVA 19% ($6,77/ml)" },
        { id: "ING-09", cat: "Verduras", nombre: "JENGIBRE", ref: "FR JENGIBRE KL (Facturas Cinco Menos 07/10 y 17/10)", precio: 15000, cant: 1000, und: "GR", notas: "Factura kilo = $15.000 ($15,00/g)" },
        { id: "ING-10", cat: "Verduras", nombre: "BATAVIA", ref: "Farduss 05/12 (BFVE-36215): 2 und = $5.800 ($2.900/und)", precio: 2900, cant: 400, und: "GR", notas: "Unidad ~400g = $2.900 ($7,25/g)" },
        { id: "ING-11", cat: "Verduras", nombre: "ZANAHORIA", ref: "SurAbastos El Nevado: 4 lb (2.000g) = $2.000 ($1.000/kg)", precio: 1000, cant: 1000, und: "GR", notas: "Bajó de $2.430-$2.700/kg (Cinco Menos) a $1.000/kg en SurAbastos" },
        { id: "ING-12", cat: "Verduras", nombre: "PEPINO", ref: "El Nevado 03/12: 4 lb = $6.000 ($1.500/lb)", precio: 3000, cant: 1000, und: "GR", notas: "Bajó a $3.000/kg ($3,00/g) en El Nevado" },
        { id: "ING-13", cat: "Verduras", nombre: "CILANTRO", ref: "SurAbastos El Nevado: 4 manojos (~500g) = $3.000 ($6.000/kg)", precio: 6000, cant: 1000, und: "GR", notas: "Bajó de $16.000-$18.000/kg (Cinco Menos) a $6.000/kg en SurAbastos" },
        { id: "ING-14", cat: "Verduras", nombre: "CEBOLLA ENCURTIDA", ref: "Cebolla roja encurtida en vinagre", precio: 3500, cant: 1000, und: "GR", notas: "Preparación interna ($3,50/g)" },
        { id: "ING-15", cat: "Tuberculos", nombre: "PAPA", ref: "El Nevado 03/12: 5 lb Pastusa = $10.000 ($2.000/lb)", precio: 4000, cant: 1000, und: "GR", notas: "Papa pastusa $4.000/kg ($4,00/g) en El Nevado 03/12" },
        { id: "ING-16", cat: "Legumbres", nombre: "FRIJOL", ref: "Mercado Superior 06/12 (GW315169): Fríjol Nima 460g = $3.950", precio: 3950, cant: 460, und: "GR", notas: "Actualizado Mercado Superior 06/12: 460g = $3.950 ($8,59/g)" },
        { id: "ING-17", cat: "Legumbres", nombre: "LENTEJA", ref: "LENTEJA DIANA 460GR", precio: 1750, cant: 460, und: "GR", notas: "Factura 460g = $1.750 ($3,80/g)" },
        { id: "ING-18", cat: "Verduras", nombre: "HABICHUELA", ref: "El Nevado 03/12: 2 lb = $4.000 ($2.000/lb)", precio: 4000, cant: 1000, und: "GR", notas: "Bajó a $4.000/kg ($4,00/g) en El Nevado 03/12" },
        { id: "ING-19", cat: "Verduras", nombre: "ARVEJA", ref: "El Nevado 03/12: 2 lb = $7.000 ($3.500/lb)", precio: 7000, cant: 1000, und: "GR", notas: "Actualizado El Nevado 03/12: $7.000/kg ($7,00/g)" },
        { id: "ING-20", cat: "Proteina", nombre: "HUEVO", ref: "Popular 04/12: Canasta 30 huevos = $14.450", precio: 14450, cant: 30, und: "UND", notas: "Canasta 30 huevos $14.450 ($482/und)" },
        { id: "ING-21", cat: "Lacteos", nombre: "LECHE", ref: "Popular 04/12: Leche Popular 900ml = $3.700", precio: 3700, cant: 900, und: "ML", notas: "Bolsa 900ml $3.700 ($4,11/ml)" },
        { id: "ING-22", cat: "Abarrotes", nombre: "MACARRONES", ref: "Mercado Superior 06/12 (GW315169): Pasta Comarrico 190g = $1.750", precio: 1750, cant: 190, und: "GR", notas: "Actualizado Mercado Superior 06/12: 190g = $1.750 ($9,21/g)" },
        { id: "ING-23", cat: "Verduras", nombre: "CEBOLLA CABEZONA", ref: "El Nevado 03/12: 3 lb = $3.900 ($1.300/lb)", precio: 2600, cant: 1000, und: "GR", notas: "Bajó a $2.600/kg ($2,60/g) en El Nevado 03/12" },
        {
          id: "ING-24", cat: "Proteina", nombre: "PECHUGA", ref: "El Barcino 03-05/12 (PUVE16004/16144): Pechuga $16.000/kg", precio: 16000, cant: 1000, und: "GR", notas: "Bajó de $18.000/kg a $16.000/kg ($16,00/g) en El Barcino"
        },
        { id: "ING-25", cat: "Verduras", nombre: "PIMENTON", ref: "SurAbastos El Nevado: 1 unidad = $500 ($2.500/kg vs $5.000 Cinco Menos)", precio: 2500, cant: 1000, und: "GR", notas: "Bajó de $5.000-$5.600/kg a $2.500/kg en SurAbastos" },
        { id: "ING-26", cat: "Verduras", nombre: "CEBOLLA MORADA", ref: "FR CEBOLLA CABEZONA ROJA KL", precio: 2890, cant: 1000, und: "GR", notas: "Factura kilo ($2,89/g)" },
        { id: "ING-27", cat: "Tuberculos", nombre: "CHIPS DE PLATANO", ref: "FR PLATANO VERDE KL (SurAbastos / Cinco Menos $1.950-$2.210/kg)", precio: 2210, cant: 1000, und: "GR", notas: "Chips de plátano verde fritos en casa ($2,21/g)" },
        { id: "ING-28", cat: "Proteina", nombre: "LOMO DE RES", ref: "El Barcino 03/12 (PUVE16004): Lomo ancho $42.000/kg", precio: 42000, cant: 1000, und: "GR", notas: "Corte Churrasco $42.000/kg ($21.000/lb) en El Barcino 03/12" },
        { id: "ING-29", cat: "Congelados", nombre: "PAPAS FRANCESAS", ref: "Alsur 02/12 (P010962): Papa Francesa fritter 2.5kg = $16.500", precio: 16500, cant: 2500, und: "GR", notas: "Bolsa 2.5kg $16.500 ($6,60/g)" },
        { id: "ING-30", cat: "Verduras", nombre: "LECHUGA", ref: "Farduss 05/12 (BFVE-36215): Batavia = $2.900/und", precio: 2900, cant: 400, und: "GR", notas: "Batavia fresca 400g $2.900 ($7,25/g)" },
        { id: "ING-31", cat: "Abarrotes", nombre: "QUINOA", ref: "QUINUA SUDESPENSA 250GR", precio: 5800, cant: 250, und: "GR", notas: "Factura 250g ($23,20/g)" },
        { id: "ING-32", cat: "Congelados", nombre: "MAIZ", ref: "Maiz tierno x 1000 Grs. Ricongelisto (Factura 3)", precio: 8400, cant: 1000, und: "GR", notas: "Total con IVA ($8,40/g)" },
        { id: "ING-33", cat: "Salsas", nombre: "SALSA MOSTAZA", ref: "Alsur 04/12 (FELC3967): Mostaza Differ 1.000g = $6.500", precio: 6500, cant: 1000, und: "GR", notas: "Bolsa 1kg $6.500 ($6,50/g) en Alsur" },
        { id: "ING-34", cat: "Abarrotes", nombre: "VINAGRE BLANCO", ref: "Vinagre Blanco x 3.000 cc (Factura 3)", precio: 5500, cant: 3000, und: "ML", notas: "Total con IVA ($1,83/ml)" },
        { id: "ING-35", cat: "Frutas", nombre: "AGUACATE", ref: "FR AGUACATE PAPELILLO KL (Facturas 06/10, 09/10, 12/10)", precio: 13800, cant: 1000, und: "GR", notas: "Factura Cinco Menos: $13.800/kg ($13,80/g)" },
        { id: "ING-36", cat: "Proteina", nombre: "POLLO A LA PLANCHA", ref: "CR PECHUGA CAMPESINA KL (Facturas 09/10, 12/10, 16/10)", precio: 13500, cant: 1000, und: "GR", notas: "Pechuga campesina $13.500/kg ($13,50/g)" },
        {
          id: "ING-37", cat: "Proteina", nombre: "CARNE DE RES", ref: "El Barcino (Facturas PUVE14058/PUVE14116): Carne fina de res $33.000/kg", precio: 33000, cant: 1000, und: "GR", notas: "Corte fino para plancha/platos a $33.000/kg ($16.500/lb) en El Barcino"
        },
        {
          id: "ING-38", cat: "Proteina", nombre: "CERDO", ref: "El Barcino 09/12: Pulpa de cerdo $16.000/kg", precio: 16000, cant: 1000, und: "GR", notas: "Subió de $15.000/kg a $16.000/kg ($8.000/lb • $16,00/g) en El Barcino"
        },
        { id: "ING-38B", cat: "Proteina", nombre: "CARNE MOLIDA", ref: "El Barcino (Factura PUVE13990): Carne molida $22.000/kg", precio: 22000, cant: 1000, und: "GR", notas: "Carne molida económica para albóndigas/guisos a $22.000/kg" },
        { id: "ING-38C", cat: "Proteina", nombre: "PERNIL DE POLLO", ref: "El Barcino (PUVE13990/14058/14116): $7.000-$10.000/kg", precio: 10000, cant: 1000, und: "GR", notas: "Ala/pernil $7.000/kg y pernil $10.000/kg en El Barcino" },
        { id: "ING-39", cat: "Tuberculos", nombre: "PLATANO MADURO", ref: "FR PLATANO VERDE/MADURO KL (Facturas 09/10, 12/10, 16/10: $1.950-$2.210/kg)", precio: 2100, cant: 1000, und: "GR", notas: "Promedio facturas Octubre: $2.100/kg ($2,10/g)" },
        { id: "ING-40", cat: "Tuberculos", nombre: "PATACON", ref: "FR PLATANO VERDE KL (Facturas 09/10, 12/10, 16/10: $1.950-$2.210/kg)", precio: 2100, cant: 1000, und: "GR", notas: "Promedio facturas Octubre: $2.100/kg ($2,10/g)" },
        { id: "ING-41", cat: "Tuberculos", nombre: "MONEDITAS DE PLATANO", ref: "FR PLATANO VERDE KL ($2.100/kg)", precio: 2100, cant: 1000, und: "GR", notas: "Chips / Moneditas de plátano ($2,10/g)" },
        { id: "ING-42", cat: "Bebidas", nombre: "PANELA", ref: "El Nevado 06/12: 6kg = $27.000 ($4.500/kg) | Popular 01/12: 6kg = $28.720", precio: 4500, cant: 1000, und: "GR", notas: "Bajó a $4.500/kg ($4,50/g) en El Nevado 06/12" },
        { id: "ING-43", cat: "Bebidas", nombre: "ZUMO DE LIMON", ref: "Pulpimorena (Actualizado 16/12/2026: $11.900/L)", precio: 11900, cant: 1000, und: "ML", notas: "Actualizado a $11.900/L ($11,90/ml) — 16/12/2026" },
        { id: "ING-44", cat: "Bebidas", nombre: "VASO DESECHABLE", ref: "Vaso plastico 12oz + Tapa (paquete x 50)", precio: 10000, cant: 50, und: "UND", notas: "Opcional empaque desechable ($200/u)" },
        { id: "ING-45", cat: "Bebidas", nombre: "PULPA DE FRUTA", ref: "Maracuyá SurAbastos 4kg = $5.400 ($1.350/kg) | Mora/Mango/Lulo", precio: 8500, cant: 1000, und: "GR", notas: "Referencia general pulpas y fruta natural ($8,50/g)" },
        { id: "ING-46", cat: "Bebidas", nombre: "AZUCAR", ref: "Azucar blanca / morena 1kg", precio: 4500, cant: 1000, und: "GR", notas: "Referencia endulzante ($4,50/g)" },
        { id: "ING-47", cat: "Bebidas", nombre: "BOLSA PARA LLEVAR", ref: "Bolsa plástica biodegradable x unidad", precio: 23, cant: 1, und: "UND", notas: "Empaque oficial para llevar ($23 COP)" },
        { id: "ING-48", cat: "Verduras", nombre: "GUASCA", ref: "FR Guasca fresca atado ($3.000 atado; 1/2 atado = $1.500 para 6 platos)", precio: 3000, cant: 100, und: "GR", notas: "Medio atado ($1.500 = 50g) rinde 6 platos de Ajiaco ($250/plato)" },
        { id: "ING-49", cat: "Proteina", nombre: "CHORIZO", ref: "CR CHORIZO CAMPESINO / ANTIOQUEÑO KL", precio: 22000, cant: 1000, und: "GR", notas: "Embutido artesanal para Mini Bandeja Paisa y Arroz Mixto" },
        { id: "ING-50", cat: "Proteina", nombre: "CHICHARRON", ref: "El Barcino (TIC 1658): Tocino carnudo de cerdo $12.000/kg", precio: 12000, cant: 1000, und: "GR", notas: "Tocino carnudo de cerdo $12.000/kg ($12,00/g) en El Barcino" },
        { id: "ING-51", cat: "Abarrotes", nombre: "OREGANO SECO", ref: "Condimento Orégano seco x 100g", precio: 3500, cant: 100, und: "GR", notas: "Insumo base para Salsa de Chimichurri y adobos" },
        { id: "ING-52", cat: "Verduras", nombre: "AJI", ref: "FR Ají picante / dulce fresco picado 500g", precio: 4000, cant: 500, und: "GR", notas: "Ají fresco para Chimichurri (2 cdas = 30g)" },
        { id: "ING-53", cat: "Verduras", nombre: "PEREJIL LISO", ref: "FR Perejil liso fresco atado 500g", precio: 3500, cant: 500, und: "GR", notas: "Hierba fresca base para Salsa de Chimichurri" },
        { id: "ING-54", cat: "Verduras", nombre: "AJO PICADO", ref: "Ajo fresco pelado SurAbastos ($8.000/kg)", precio: 8000, cant: 1000, und: "GR", notas: "Dientes de ajo picados para Chimichurri y Ajillo ($8,00/g)" },
        { id: "ING-55", cat: "Abarrotes", nombre: "VINAGRE VINO BLANCO", ref: "Vinagre de vino blanco botella 1000ml", precio: 12000, cant: 1000, und: "ML", notas: "Vinagre de vino blanco para Chimichurri" },
        { id: "ING-56", cat: "Abarrotes", nombre: "ACEITE NEUTRO", ref: "Bidón Aceite 20L / 20.000ml ($110.000)", precio: 110000, cant: 20000, und: "ML", notas: "Media taza = 120 ml para Chimichurri ($5,50/ml)" },
        { id: "ING-57", cat: "Abarrotes", nombre: "PIMIENTA RECIEN MOLIDA", ref: "Pimienta negra recién molida 100g", precio: 4500, cant: 100, und: "GR", notas: "Cucharada recién molida = 6g para Chimichurri" },
        { id: "ING-58", cat: "Tuberculos", nombre: "PAPA CRIOLLA", ref: "SurAbastos El Nevado: 1/4 @ (3.125g) = $12.000 ($3.840/kg)", precio: 3800, cant: 1000, und: "GR", notas: "Bajó de $6.000-$7.200/kg (Cinco Menos) a $3.800-$3.840/kg en SurAbastos" },
        { id: "ING-59", cat: "Verduras", nombre: "MAZORCA", ref: "FR 4 Mazorcas tiernas ($6.000 = 15 porciones; ~4 porc/mazorca)", precio: 6000, cant: 15, und: "PORC", notas: "15 porciones de 4 mazorcas ($400/porción en Ajiaco)" },
        { id: "ING-60", cat: "Abarrotes", nombre: "AREPA", ref: "Arepa de maíz tela paquete x 10 unds", precio: 3500, cant: 10, und: "UND", notas: "Acompañamiento tradicional ($350/und)" },
        { id: "ING-61", cat: "Lacteos", nombre: "CREMA DE LECHE", ref: "Alsur 04/12 (FELC3967): Mr Quick 900g = $17.900", precio: 17900, cant: 900, und: "GR", notas: "Bolsa 900g $17.900 ($19,89/g)" },
        { id: "ING-62", cat: "Abarrotes", nombre: "CUCHUCO", ref: "CUCHUCO 500GR (Factura 17/10 9B-24128)", precio: 1900, cant: 500, und: "GR", notas: "Base para Sopa de Cuchuco del Menú 1 ($3,80/g)" },
        { id: "ING-63", cat: "Tuberculos", nombre: "ARRACACHA", ref: "FR ARRACACHA KL (Factura 06/10 9B-23591 y Lista SurAbastos)", precio: 5500, cant: 1000, und: "GR", notas: "Base para Sopa de Arracacha del Menú 6 ($5,50/g)" },
        { id: "ING-64", cat: "Tuberculos", nombre: "GUINEO", ref: "FR GUINEO KL (Factura 06/10 9B-23591: 1,365 kg = $4.095)", precio: 3000, cant: 1000, und: "GR", notas: "Base para Sopa de Guineo del Menú 7 ($3,00/g)" },
        { id: "ING-65", cat: "Verduras", nombre: "AHUYAMA", ref: "SurAbastos El Nevado: Ahuyama 2 lb (1.000g) = $4.400", precio: 4400, cant: 1000, und: "GR", notas: "Principio de Ahuyama del Menú 4 ($4,40/g)" },
        { id: "ING-66", cat: "Verduras", nombre: "REMOLACHA", ref: "FR REMOLACHA KL (Factura 14/10 9B-23956: 1,42 kg = $4.260)", precio: 3000, cant: 1000, und: "GR", notas: "Base para Ensalada Roja del Menú 1 ($3,00/g)" },
        { id: "ING-67", cat: "Verduras", nombre: "REPOLLO", ref: "SurAbastos: Repollo morado / blanco 1 unidad grande (~1.000g)", precio: 3500, cant: 1000, und: "GR", notas: "Ensalada de Repollo Morado/Blanco Menús 3 y 7 ($3,50/g)" },
        { id: "ING-68", cat: "Abarrotes", nombre: "CEREAL CORDOBA", ref: "CEREAL CORDOBA 225G TRIGO (Facturas 12/10 y 16/10: $1.850-$2.150)", precio: 1850, cant: 225, und: "GR", notas: "Base para Sopa de Cereales (Menú 2) y Arroz con Fideos (Menú 4) ($8,22/g)" },
        { id: "ING-69", cat: "Abarrotes", nombre: "ESPAGUETIS", ref: "PASTA DORIA SPAGHETTI / CONCHA 250G (Factura 12/10 9B-23826)", precio: 900, cant: 250, und: "GR", notas: "Espaguetis (Menús 2 y 6), Pasta Fría (Menú 3) y Sopa de Pastas/Concha ($3,60/g)" },
        { id: "ING-70", cat: "Salsas", nombre: "MAYONESA", ref: "Alsur 04/12 (FELC3967): Mayonesa Tomatico 1.000g = $11.700", precio: 11700, cant: 1000, und: "GR", notas: "Bajó a $11.700/kg ($11,70/g) en Alsur" },
        { id: "ING-71", cat: "Proteina", nombre: "HUESO DE SUSTANCIA", ref: "CR HUESO DE SUSTANCIA KL (Factura 17/10 9B-24128: $2.999/kg)", precio: 3000, cant: 1000, und: "GR", notas: "Sustancia base para las 7 Sopas del Día ($3,00/g)" },
        { id: "ING-72", cat: "Verduras", nombre: "APIO", ref: "SurAbastos El Nevado: 1 Mata Apio = $3.500 (Cinco Menos $2.000/kg)", precio: 2500, cant: 1000, und: "GR", notas: "Aromático para sopas, arroz y carnes ($2,50/g)" },
        { id: "ING-73", cat: "Verduras", nombre: "CIMARRON", ref: "SurAbastos El Nevado: 2 manojos = $2.000", precio: 8000, cant: 1000, und: "GR", notas: "Cilantro cimarrón para sancocho, sopas y frijol ($8,00/g)" },
        { id: "ING-74", cat: "Frutas", nombre: "NARANJA", ref: "FRUVER NARANJA COMUN KILO (Factura Mercaneiva 16/10: $2.780/kg)", precio: 2780, cant: 1000, und: "GR", notas: "Base para Pollo a la Naranja del Menú 6 ($2,78/g)" },
        { id: "ING-75", cat: "Proteina", nombre: "COSTILLA DE CERDO", ref: "CR COSTILLA DE CERDO ESPECIAL BBQ KL (SurAbastos)", precio: 18500, cant: 1000, und: "GR", notas: "Proteína para Plato Especial Costilla BBQ ($20.000 PVP)" },
        { id: "ING-76", cat: "Proteina", nombre: "TILAPIA", ref: "Tilapia fresca por unidad (~100g c/u = $2.500 COP)", precio: 2500, cant: 100, und: "GR", notas: "Cada tilapia de 100g sale en aprox. $2.500 COP ($25,00/g)" },
        { id: "ING-77", cat: "Proteina", nombre: "CAMARONES", ref: "Bolsa de camarones x 250g ($6.000 COP / Ara)", precio: 6000, cant: 250, und: "GR", notas: "Bolsa de aprox. 250g = $6.000 COP ($24,00/g)" },
        { id: "ING-78", cat: "Salsas", nombre: "SALSA MARINERA", ref: "Sobre de salsa / crema marinera ($2.000 COP)", precio: 2000, cant: 1, und: "UND", notas: "Sobre de salsa marinera ($2.000 COP/sobre)" }
      ],
      jugosVariedad: [
        { id: "jugo-1", nombre: "Jugo de Mora en Agua", base: "agua", baseMl: 250, pulpaG: 120, precioPulpaKg: 9500, azucarG: 30, empaque: "mesa", varPct: 10, pvp: 5000 },
        { id: "jugo-2", nombre: "Jugo de Mango en Agua", base: "agua", baseMl: 250, pulpaG: 120, precioPulpaKg: 8500, azucarG: 25, empaque: "mesa", varPct: 10, pvp: 5000 },
        { id: "jugo-3", nombre: "Jugo de Lulo en Agua", base: "agua", baseMl: 250, pulpaG: 120, precioPulpaKg: 11000, azucarG: 35, empaque: "mesa", varPct: 10, pvp: 5500 },
        { id: "jugo-4", nombre: "Jugo de Maracuyá en Agua", base: "agua", baseMl: 260, pulpaG: 100, precioPulpaKg: 9000, azucarG: 40, empaque: "mesa", varPct: 10, pvp: 5000 },
        { id: "jugo-5", nombre: "Jugo de Fresa en Leche", base: "leche", baseMl: 250, pulpaG: 120, precioPulpaKg: 10500, azucarG: 30, empaque: "mesa", varPct: 10, pvp: 6500 }
      ],

      nomina: [
        { cargo: "Jefe de Cocina", turno: "Turno diario", valorTurno: 90000, dias: 22 },
        { cargo: "Auxiliar de Cocina", turno: "Turno diario", valorTurno: 60000, dias: 22 },
        { cargo: "Mesera / Atencion", turno: "Turno diario", valorTurno: 50000, dias: 22 },
        { cargo: "Cajera / Administracion", turno: "Turno diario", valorTurno: 30000, dias: 22 },
        { cargo: "Mesero (Santiago - 4h)", turno: "Medio turno", valorTurno: 30000, dias: 22 }
      ],

      rentaLocal: 900000,

      servicios: [
        { concepto: "Energia Electrica (Luz)", dist: "Real Notion", mensual: 731650, dias: 30 },
        { concepto: "Gas Natural / Pipeta", dist: "Real Notion", mensual: 228000, dias: 30 },
        { concepto: "LucasPOS (Software POS)", dist: "Real Notion", mensual: 44700, dias: 30 },
        { concepto: "Agua y Alcantarillado", dist: "Real Notion", mensual: 18600, dias: 30 }
      ],
      gastosExtras: [],

      ejecutivosPVPs: {
        arrozSalteado: 25000,
        churrasquito: 32000,
        pechuga: 26000,
        saludable: 25000,
        paisa: 20000,
        ajiaco: 20000
      },
      especialesPVPs: {
        arrozMixto: 20000,
        paisa: 20000,
        ajiaco: 20000,
        costillaBbq: 20000,
        arrozPollo: 20000,
        tilapiaMarinera: 20000
      },
      almPVP: 13000
    };


    function formatCOP(valor) {
      if (isNaN(valor) || valor === null) return "$ 0";
      return "$ " + Math.round(valor).toLocaleString("es-CO");
    }

    function formatNumber(valor, dec = 0) {
      if (isNaN(valor) || valor === null) return "0";
      return Number(valor).toLocaleString("es-CO", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }

    function getCostoUnitario(nombreInsumo) {
      const ing = appData.ingredientes.find(i => i.nombre.trim().toUpperCase() === nombreInsumo.trim().toUpperCase());
      if (!ing || ing.cant <= 0) return 0;
      return ing.precio / ing.cant;
    }

    /* =====================================================================
       CÁLCULO DINÁMICO DEL MODELO COMPLETO (PDF Y EXCEL)
       ===================================================================== */
    function calcularModeloCompleto() {
      // 1. SUBRECETAS Y PREPARACIONES BASE
      // Subreceta 1: Pasta de Ajo
      const pastaAjoIngs = [
        { nombre: "AJO", und: "GR", cant: 300, unit: getCostoUnitario("AJO"), origen: "Hoja Precios" },
        { nombre: "ACEITE", und: "GR", cant: 200, unit: getCostoUnitario("ACEITE"), origen: "Hoja Precios" }
      ];
      const pastaAjoCostoBruto = pastaAjoIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const pastaAjoConVar = pastaAjoCostoBruto * 1.10;
      const pastaAjoRend = 500;
      const pastaAjoUnit = pastaAjoConVar / pastaAjoRend;

      // Subreceta 2: Hogo
      const hogoIngs = [
        { nombre: "TOMATE", und: "GR", cant: 1000, unit: getCostoUnitario("TOMATE"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA LARGA", und: "GR", cant: 700, unit: getCostoUnitario("CEBOLLA LARGA"), origen: "Hoja Precios" },
        { nombre: "PASTA DE AJO", und: "GR", cant: 60, unit: pastaAjoUnit, origen: "Subreceta: PASTA DE AJO" }
      ];
      const hogoCostoBruto = hogoIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const hogoConVar = hogoCostoBruto * 1.10;
      const hogoRend = 1760;
      const hogoUnit = hogoConVar / hogoRend;

      // Subreceta 3: Ensalada de Pepino
      const ensaladaIngs = [
        { nombre: "BATAVIA", und: "GR", cant: 500, unit: getCostoUnitario("BATAVIA"), origen: "Hoja Precios" },
        { nombre: "ZANAHORIA", und: "GR", cant: 250, unit: getCostoUnitario("ZANAHORIA"), origen: "Hoja Precios" },
        { nombre: "TOMATE", und: "GR", cant: 250, unit: getCostoUnitario("TOMATE"), origen: "Hoja Precios" },
        { nombre: "PEPINO", und: "GR", cant: 250, unit: getCostoUnitario("PEPINO"), origen: "Hoja Precios" },
        { nombre: "CILANTRO", und: "GR", cant: 150, unit: getCostoUnitario("CILANTRO"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA ENCURTIDA", und: "GR", cant: 10, unit: getCostoUnitario("CEBOLLA ENCURTIDA"), origen: "Hoja Precios" }
      ];
      const ensaladaCostoBruto = ensaladaIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const ensaladaConVar = ensaladaCostoBruto * 1.10;
      const ensaladaRend = 1410;
      const ensaladaUnit = ensaladaConVar / ensaladaRend;

      // Subreceta 4: Arroz Aliñado
      const arrozAlinadoIngs = [
        { nombre: "ARROZ", und: "GR", cant: 500, unit: getCostoUnitario("ARROZ"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA LARGA", und: "GR", cant: 100, unit: getCostoUnitario("CEBOLLA LARGA"), origen: "Hoja Precios" },
        { nombre: "TOMATE", und: "GR", cant: 150, unit: getCostoUnitario("TOMATE"), origen: "Hoja Precios" },
        { nombre: "PASTA DE AJO", und: "GR", cant: 60, unit: pastaAjoUnit, origen: "Subreceta: PASTA DE AJO" },
        { nombre: "AGUA", und: "ML", cant: 1000, unit: getCostoUnitario("AGUA"), origen: "Hoja Precios" },
        { nombre: "ACEITE", und: "ML", cant: 120, unit: getCostoUnitario("ACEITE"), origen: "Hoja Precios" },
        { nombre: "SAL", und: "GR", cant: 10, unit: getCostoUnitario("SAL"), origen: "Hoja Precios" }
      ];
      const arrozAlinadoCostoBruto = arrozAlinadoIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const arrozAlinadoConVar = arrozAlinadoCostoBruto * 1.10;
      const arrozAlinadoRend = 1940;
      const arrozAlinadoUnit = arrozAlinadoConVar / arrozAlinadoRend;

      // Subreceta 5: Arroz de Soja
      const arrozSojaIngs = [
        { nombre: "ARROZ", und: "GR", cant: 500, unit: getCostoUnitario("ARROZ"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA LARGA", und: "GR", cant: 200, unit: getCostoUnitario("CEBOLLA LARGA"), origen: "Hoja Precios" },
        { nombre: "SOJA", und: "ML", cant: 150, unit: getCostoUnitario("SOJA"), origen: "Hoja Precios" },
        { nombre: "JENGIBRE", und: "GR", cant: 50, unit: getCostoUnitario("JENGIBRE"), origen: "Hoja Precios" },
        { nombre: "AGUA", und: "ML", cant: 850, unit: getCostoUnitario("AGUA"), origen: "Hoja Precios" },
        { nombre: "ACEITE", und: "ML", cant: 50, unit: getCostoUnitario("ACEITE"), origen: "Hoja Precios" },
        { nombre: "SAL", und: "GR", cant: 5, unit: getCostoUnitario("SAL"), origen: "Hoja Precios" }
      ];
      const arrozSojaCostoBruto = arrozSojaIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const arrozSojaConVar = arrozSojaCostoBruto * 1.10;
      const arrozSojaRend = 1805;
      const arrozSojaUnit = arrozSojaConVar / arrozSojaRend;

      // Subreceta 6: Frijol
      const frijolIngs = [
        { nombre: "FRIJOL", und: "GR", cant: 250, unit: getCostoUnitario("FRIJOL"), origen: "Hoja Precios" },
        { nombre: "ZANAHORIA", und: "GR", cant: 100, unit: getCostoUnitario("ZANAHORIA"), origen: "Hoja Precios" },
        { nombre: "PAPA", und: "GR", cant: 150, unit: getCostoUnitario("PAPA"), origen: "Hoja Precios" },
        { nombre: "AGUA", und: "ML", cant: 500, unit: getCostoUnitario("AGUA"), origen: "Hoja Precios" },
        { nombre: "HOGO", und: "GR", cant: 350, unit: hogoUnit, origen: "Subreceta: HOGO" }
      ];
      const frijolCostoBruto = frijolIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const frijolConVar = frijolCostoBruto * 1.10;
      const frijolRend = 1350;
      const frijolUnit = frijolConVar / frijolRend;

      // Subreceta 7: Lenteja
      const lentejaIngs = [
        { nombre: "LENTEJA", und: "GR", cant: 250, unit: getCostoUnitario("LENTEJA"), origen: "Hoja Precios" },
        { nombre: "ZANAHORIA", und: "GR", cant: 100, unit: getCostoUnitario("ZANAHORIA"), origen: "Hoja Precios" },
        { nombre: "PAPA", und: "GR", cant: 150, unit: getCostoUnitario("PAPA"), origen: "Hoja Precios" },
        { nombre: "HOGO", und: "GR", cant: 350, unit: hogoUnit, origen: "Subreceta: HOGO" },
        { nombre: "AGUA", und: "ML", cant: 750, unit: getCostoUnitario("AGUA"), origen: "Hoja Precios" }
      ];
      const lentejaCostoBruto = lentejaIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const lentejaConVar = lentejaCostoBruto * 1.10;
      const lentejaRend = 1600;
      const lentejaUnit = lentejaConVar / lentejaRend;

      // Subreceta 8: Verduras
      const verdurasIngs = [
        { nombre: "HABICHUELA", und: "GR", cant: 250, unit: getCostoUnitario("HABICHUELA"), origen: "Hoja Precios" },
        { nombre: "ZANAHORIA", und: "GR", cant: 100, unit: getCostoUnitario("ZANAHORIA"), origen: "Hoja Precios" },
        { nombre: "ARVEJA", und: "GR", cant: 150, unit: getCostoUnitario("ARVEJA"), origen: "Hoja Precios" },
        { nombre: "HOGO", und: "GR", cant: 300, unit: hogoUnit, origen: "Subreceta: HOGO" },
        { nombre: "HUEVO", und: "UND", cant: 1, unit: getCostoUnitario("HUEVO"), origen: "Hoja Precios" },
        { nombre: "LECHE", und: "ML", cant: 100, unit: getCostoUnitario("LECHE"), origen: "Hoja Precios" }
      ];
      const verdurasCostoBruto = verdurasIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const verdurasConVar = verdurasCostoBruto * 1.10;
      const verdurasRend = 901;
      const verdurasUnit = verdurasConVar / verdurasRend;

      // Subreceta 9: Macarrones
      const macarronesIngs = [
        { nombre: "MACARRONES", und: "GR", cant: 250, unit: getCostoUnitario("MACARRONES"), origen: "Hoja Precios" },
        { nombre: "TOMATE", und: "GR", cant: 300, unit: getCostoUnitario("TOMATE"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA LARGA", und: "GR", cant: 150, unit: getCostoUnitario("CEBOLLA LARGA"), origen: "Hoja Precios" },
        { nombre: "CEBOLLA CABEZONA", und: "GR", cant: 150, unit: getCostoUnitario("CEBOLLA CABEZONA"), origen: "Hoja Precios" },
        { nombre: "PASTA DE AJO", und: "GR", cant: 30, unit: pastaAjoUnit, origen: "Subreceta: PASTA DE AJO" },
        { nombre: "LECHE", und: "ML", cant: 150, unit: getCostoUnitario("LECHE"), origen: "Hoja Precios" },
        { nombre: "HUEVO", und: "UND", cant: 1, unit: getCostoUnitario("HUEVO"), origen: "Hoja Precios" }
      ];
      const macarronesCostoBruto = macarronesIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const macarronesConVar = macarronesCostoBruto * 1.10;
      const macarronesRend = 1031;
      const macarronesUnit = macarronesConVar / macarronesRend;

      // Subreceta 10: Salsa de Chimichurri (Receta solicitada por el usuario)
      const chimichurriIngs = [
        { nombre: "PEREJIL LISO", und: "GR", cant: 60, unit: getCostoUnitario("PEREJIL LISO"), origen: "Hoja Precios" },
        { nombre: "AJO PICADO", und: "GR", cant: 25, unit: getCostoUnitario("AJO PICADO"), origen: "Hoja Precios" },
        { nombre: "OREGANO SECO", und: "GR", cant: 8, unit: getCostoUnitario("OREGANO SECO"), origen: "Hoja Precios" },
        { nombre: "AJI", und: "GR", cant: 30, unit: getCostoUnitario("AJI"), origen: "Hoja Precios (2 cdas)" },
        { nombre: "VINAGRE VINO BLANCO", und: "ML", cant: 50, unit: getCostoUnitario("VINAGRE VINO BLANCO"), origen: "Hoja Precios" },
        { nombre: "ACEITE NEUTRO", und: "ML", cant: 120, unit: getCostoUnitario("ACEITE NEUTRO"), origen: "Hoja Precios (media taza)" },
        { nombre: "SAL", und: "GR", cant: 12, unit: getCostoUnitario("SAL"), origen: "Hoja Precios (1 cda)" },
        { nombre: "PIMIENTA RECIEN MOLIDA", und: "GR", cant: 6, unit: getCostoUnitario("PIMIENTA RECIEN MOLIDA"), origen: "Hoja Precios (1 cda)" }
      ];
      const chimichurriCostoBruto = chimichurriIngs.reduce((acc, i) => acc + (i.cant * i.unit), 0);
      const chimichurriConVar = chimichurriCostoBruto * 1.10;
      const chimichurriRend = 311;
      const chimichurriUnit = chimichurriConVar / chimichurriRend;
      const chimichurriPorcion = 25;
      const chimichurriCostoPorcion = chimichurriPorcion * chimichurriUnit;

      // 2. BEBIDAS: LIMONADA DE PANELA
      const lemonAguaTotal = 20000;
      const lemonPanelaTotal = 1000;
      const lemonLimonTotal = 500;

      const lemonCostoLoteBruto = (lemonAguaTotal * 0.30) +
                                  (lemonPanelaTotal * 5.00) +
                                  (lemonLimonTotal * 11.20);
      const lemonCostoLoteConVar = lemonCostoLoteBruto; // $16.600 COP exactos por tanda
      const lemonRendTotal = 21100; // ~21.1 L (21,100 ml)
      const lemonCostoPorMl = lemonCostoLoteConVar / lemonRendTotal;

      const lemonPorcionVasoMl = 320; // 320 ml (~66 vasos/tanda)
      const lemonCostoLiquidoVaso = lemonPorcionVasoMl * lemonCostoPorMl; // ~$252 COP
      const costoBolsaLlevar = getCostoUnitario("BOLSA PARA LLEVAR") || 23;
      const lemonCostoTotalLlevar = lemonCostoLiquidoVaso + costoBolsaLlevar;

      // Subrecetas adicionales de los Menús del Día (Arroz blanco, Arroz con fideos, 11 Principios Oficiales, Ensaladas y 8 Sopas Oficiales)
      const arrozBlancoUnit = (((500 * getCostoUnitario("ARROZ")) + (1000 * getCostoUnitario("AGUA")) + (60 * getCostoUnitario("ACEITE")) + (10 * getCostoUnitario("SAL"))) * 1.10) / 1600;
      const arrozFideosUnit = (((450 * getCostoUnitario("ARROZ")) + (80 * getCostoUnitario("CEREAL CORDOBA")) + (1000 * getCostoUnitario("AGUA")) + (70 * getCostoUnitario("ACEITE")) + (10 * getCostoUnitario("SAL"))) * 1.10) / 1610;
      const arvejaGuisadaUnit = (((350 * getCostoUnitario("ARVEJA")) + (100 * getCostoUnitario("ZANAHORIA")) + (150 * getCostoUnitario("PAPA")) + (300 * hogoUnit) + (500 * getCostoUnitario("AGUA"))) * 1.10) / 1400;
      const espaguetisUnit = (((250 * getCostoUnitario("ESPAGUETIS")) + (250 * hogoUnit) + (100 * getCostoUnitario("LECHE")) + (400 * getCostoUnitario("AGUA"))) * 1.10) / 1000;
      const pastaFriaUnit = (((250 * getCostoUnitario("ESPAGUETIS")) + (120 * getCostoUnitario("MAYONESA")) + (100 * getCostoUnitario("ZANAHORIA")) + (80 * getCostoUnitario("ARVEJA")) + (450 * getCostoUnitario("AGUA"))) * 1.10) / 1000;
      const ensaladaRusaUnit = (((600 * getCostoUnitario("PAPA")) + (150 * getCostoUnitario("ZANAHORIA")) + (100 * getCostoUnitario("ARVEJA")) + (150 * getCostoUnitario("MAYONESA"))) * 1.10) / 1000;
      const purePapaUnit = (((800 * getCostoUnitario("PAPA")) + (150 * getCostoUnitario("LECHE")) + (50 * getCostoUnitario("CREMA DE LECHE"))) * 1.10) / 1000;
      const ahuyamaUnit = (((800 * getCostoUnitario("AHUYAMA")) + (200 * hogoUnit)) * 1.10) / 1000;
      const pureAuyamaUnit = (((800 * getCostoUnitario("AHUYAMA")) + (150 * getCostoUnitario("LECHE")) + (50 * (getCostoUnitario("CREMA DE LECHE") || 14.5))) * 1.10) / 1000;
      const garbanzoUnit = (((300 * (getCostoUnitario("GARBANZO") || getCostoUnitario("FRIJOL"))) + (100 * getCostoUnitario("ZANAHORIA")) + (150 * getCostoUnitario("PAPA")) + (300 * hogoUnit) + (550 * getCostoUnitario("AGUA"))) * 1.10) / 1400;
      const habichuelaUnit = (((400 * getCostoUnitario("HABICHUELA")) + (150 * getCostoUnitario("ZANAHORIA")) + (150 * getCostoUnitario("PAPA")) + (250 * hogoUnit) + (150 * getCostoUnitario("AGUA"))) * 1.10) / 1100;

      // Ensaladas del día (60g por plato)
      const ensaladaBataviaUnit = (((400 * getCostoUnitario("BATAVIA")) + (200 * getCostoUnitario("TOMATE")) + (100 * getCostoUnitario("CEBOLLA CABEZONA"))) * 1.10) / 700;
      const ensaladaRepolloUnit = (((500 * getCostoUnitario("REPOLLO")) + (200 * getCostoUnitario("ZANAHORIA")) + (50 * getCostoUnitario("ZUMO DE LIMON"))) * 1.10) / 750;
      const ensaladaRojaUnit = (((500 * getCostoUnitario("REMOLACHA")) + (300 * getCostoUnitario("ZANAHORIA")) + (100 * getCostoUnitario("CEBOLLA CABEZONA"))) * 1.10) / 900;

      // Sopas del día (8 Opciones Oficiales • Lote de 10 porciones de 250ml = 2.500ml con Hueso de Sustancia, Papa, Hogo, Cilantro y base específica)
      const baseSopaComun = (250 * getCostoUnitario("HUESO DE SUSTANCIA")) + (300 * getCostoUnitario("PAPA")) + (150 * getCostoUnitario("PAPA CRIOLLA")) + (120 * hogoUnit) + (30 * getCostoUnitario("CILANTRO")) + (2000 * getCostoUnitario("AGUA"));
      const sopaArrozPorcion = ((baseSopaComun + (180 * getCostoUnitario("ARROZ")) + (80 * getCostoUnitario("ARVEJA")) + (80 * getCostoUnitario("ZANAHORIA"))) * 1.10) / 10;
      const sopaCerealesPorcion = ((baseSopaComun + (180 * getCostoUnitario("CEREAL CORDOBA"))) * 1.10) / 10;
      const sopaCuchucoPorcion = ((baseSopaComun + (200 * getCostoUnitario("CUCHUCO")) + (100 * getCostoUnitario("ARVEJA"))) * 1.10) / 10;
      const sopaGuineoPorcion = ((baseSopaComun + (400 * getCostoUnitario("GUINEO"))) * 1.10) / 10;
      const sopaMutePorcion = ((baseSopaComun + (250 * (getCostoUnitario("MAIZ MUTE") || 5.0)) + (100 * getCostoUnitario("PAPA"))) * 1.10) / 10;
      const sopaConchaPorcion = ((baseSopaComun + (200 * getCostoUnitario("ESPAGUETIS"))) * 1.10) / 10;
      const sopaPlatanoPorcion = ((baseSopaComun + (380 * (getCostoUnitario("PATACON") || 2.1))) * 1.10) / 10;
      const sopaVerdurasPorcion = ((baseSopaComun + (150 * getCostoUnitario("ZANAHORIA")) + (150 * getCostoUnitario("HABICHUELA")) + (100 * getCostoUnitario("ARVEJA"))) * 1.10) / 10;
      const sopaArracachaPorcion = ((baseSopaComun + (350 * getCostoUnitario("ARRACACHA"))) * 1.10) / 10;

      // 3. PLATOS EJECUTIVOS (4 PLATOS OFICIALES EN CARTA) Y ESPECIALES (4 PLATOS ESPECIALES)
      // 1. Arroz Salteado ($25.000 PVP en Menús del Día)
      const arrozSalteadoComida = ((250 * getCostoUnitario("ARROZ")) + (200 * getCostoUnitario("PECHUGA")) +
                                   (40 * getCostoUnitario("PIMENTON")) + (40 * getCostoUnitario("CEBOLLA MORADA")) +
                                   (40 * getCostoUnitario("ZANAHORIA")) + (120 * getCostoUnitario("CHIPS DE PLATANO"))) * 1.10;
      const arrozSalteadoTotal = arrozSalteadoComida + lemonCostoLiquidoVaso;
      const arrozSalteadoPVP = (appData.ejecutivosPVPs && appData.ejecutivosPVPs.arrozSalteado) || 25000;

      // 2. Churrasco ($32.000 PVP en Menús del Día • Corte Lomo Ancho $39.000/kg = $19.500/lb según Factura 06/10)
      const churrasquitoComida = ((100 * getCostoUnitario("PAPAS FRANCESAS")) +
                                  (340 * getCostoUnitario("LOMO DE RES")) +
                                  (60 * ensaladaUnit)) * 1.10;
      const churrasquitoTotal = churrasquitoComida + lemonCostoLiquidoVaso;
      const churrasquitoPVP = (appData.ejecutivosPVPs && appData.ejecutivosPVPs.churrasquito) || 32000;

      // 3. Pechuga a la Plancha ($26.000 PVP en Menús del Día)
      const pechugaComida = ((100 * getCostoUnitario("PAPAS FRANCESAS")) +
                             (300 * getCostoUnitario("POLLO A LA PLANCHA")) +
                             (60 * ensaladaUnit)) * 1.10;
      const pechugaTotal = pechugaComida + lemonCostoLiquidoVaso;
      const pechugaPVP = (appData.ejecutivosPVPs && appData.ejecutivosPVPs.pechuga) || 26000;

      // 4. Plato Saludable ($25.000 PVP en Menús del Día)
      const saludableComida = ((80 * getCostoUnitario("LECHUGA")) + (80 * getCostoUnitario("TOMATE")) +
                               (40 * getCostoUnitario("CEBOLLA CABEZONA")) + (40 * getCostoUnitario("ZANAHORIA")) +
                               (30 * getCostoUnitario("QUINOA")) + (40 * getCostoUnitario("MAIZ")) +
                               (120 * getCostoUnitario("AGUACATE")) + (200 * getCostoUnitario("POLLO A LA PLANCHA"))) * 1.10;
      const saludableTotal = saludableComida + lemonCostoLiquidoVaso;
      const saludablePVP = (appData.ejecutivosPVPs && appData.ejecutivosPVPs.saludable) || 25000;

      // 5. Mini Bandeja Paisa (Especial Menú 7 - SIN AREPA, PVP $20.000)
      const paisaComida = ((110 * arrozAlinadoUnit) + (140 * frijolUnit) +
                           (70 * getCostoUnitario("CHICHARRON")) +
                           (70 * getCostoUnitario("CHORIZO")) +
                           (60 * getCostoUnitario("CARNE DE RES")) +
                           (1 * getCostoUnitario("HUEVO")) +
                           (60 * getCostoUnitario("PLATANO MADURO")) +
                           (50 * getCostoUnitario("AGUACATE"))) * 1.10;
      const paisaTotal = paisaComida + lemonCostoLiquidoVaso;
      const paisaPVP = (appData.especialesPVPs && appData.especialesPVPs.paisa) || 20000;

      // 6. Sopa de Ajiaco Santafereño (Especial Menú 1 - Lote real: 6 porciones, PVP $20.000)
      const ajiacoComida = (127.3333 * getCostoUnitario("PECHUGA")) +
                           (50 * (getCostoUnitario("CREMA DE LECHE") || 14.5)) +
                           (125 * getCostoUnitario("PAPA CRIOLLA")) +
                           (1 * (getCostoUnitario("MAZORCA") || 400)) +
                           (83.3333 * getCostoUnitario("PAPA")) +
                           (8.3333 * getCostoUnitario("GUASCA")) +
                           (500 * getCostoUnitario("AGUA"));
      const ajiacoTotal = ajiacoComida + lemonCostoLiquidoVaso;
      const ajiacoPVP = (appData.especialesPVPs && appData.especialesPVPs.ajiaco) || 20000;

      // 7. Arroz Mixto (Especial - Rendimiento 7 platos, PVP $20.000)
      const arrozMixtoDinamicoConChorizo = (81.4 * getCostoUnitario("CARNE DE RES")) +
                                           (71.4 * getCostoUnitario("CHICHARRON")) +
                                           (0.64 * 2009.375) +
                                           (71.4 * getCostoUnitario("ARROZ")) +
                                           (42.9 * getCostoUnitario("PLATANO MADURO")) +
                                           (42.9 * getCostoUnitario("SOJA")) +
                                           (21.4 * getCostoUnitario("ARVEJA")) +
                                           (21.4 * getCostoUnitario("ZANAHORIA")) +
                                           (21.4 * getCostoUnitario("CEBOLLA CABEZONA")) +
                                           (21.4 * getCostoUnitario("PIMENTON")) +
                                           (5.7 * getCostoUnitario("AJO")) + 231.08;
      const arrozMixtoComida = Math.round(arrozMixtoDinamicoConChorizo);
      const arrozMixtoSinChorizo = Math.round(arrozMixtoDinamicoConChorizo - (0.64 * 2009.375));
      const arrozMixtoTotal = arrozMixtoComida + lemonCostoLiquidoVaso;
      const arrozMixtoPVP = (appData.especialesPVPs && appData.especialesPVPs.arrozMixto) || 20000;

      // 8. Costilla BBQ (Especial Menú 6 - Costilla de cerdo 220g en salsa BBQ + Arroz + Fríjol + Tajadas + Ensalada Batavia + Sopa Arracacha, PVP $20.000)
      const costillaBbqComida = ((220 * (getCostoUnitario("COSTILLA DE CERDO") || 18.5)) +
                                 (110 * arrozBlancoUnit) +
                                 (140 * frijolUnit) +
                                 (120 * getCostoUnitario("PLATANO MADURO")) +
                                 (60 * ensaladaBataviaUnit) +
                                 sopaArracachaPorcion) * 1.10;
      const costillaBbqTotal = costillaBbqComida + lemonCostoLiquidoVaso;
      const costillaBbqPVP = (appData.especialesPVPs && appData.especialesPVPs.costillaBbq) || 20000;

      // 9. Arroz con Pollo (Especial - Rendimiento 8 platos, Batch 2lb arroz + 990g pollo)
      const uArroz = getCostoUnitario("ARROZ");
      const uPechuga = getCostoUnitario("PECHUGA DE POLLO") || 18.0;
      const uArveja = getCostoUnitario("ARVEJA");
      const uZanahoria = getCostoUnitario("ZANAHORIA");
      const uHabichuela = getCostoUnitario("HABICHUELA");
      const uPimenton = getCostoUnitario("PIMENTON");
      const uAjo = getCostoUnitario("AJO");
      const uCebolla = getCostoUnitario("CEBOLLA LARGA");
      const uTomate = getCostoUnitario("TOMATE");
      const uApio = getCostoUnitario("APIO");
      const uChorizo = 2009.375;
      const uAceite = getCostoUnitario("ACEITE") || 5.50;
      const uSal = getCostoUnitario("SAL") || 2.85;

      const arrozPolloBatchCosto = (1000 * uArroz) +
                                   (760 * uPechuga) +
                                   (230 * uPechuga) +
                                   (180 * uArveja) +
                                   (200 * uZanahoria) +
                                   (180 * uHabichuela) +
                                   (100 * uPimenton) +
                                   (80 * uAjo) +
                                   (60 * uCebolla) +
                                   (120 * uTomate) +
                                   (30 * uApio) +
                                   (2 * uChorizo) +
                                   (30 * uAceite) +
                                   (15 * uSal);
      const arrozPolloRendimiento = 8;
      const arrozPolloComida = Math.round(arrozPolloBatchCosto / arrozPolloRendimiento);
      const arrozPolloSinChorizo = Math.round((arrozPolloBatchCosto - (2 * uChorizo)) / arrozPolloRendimiento);
      const arrozPolloTotal = arrozPolloComida + lemonCostoLiquidoVaso;
      const arrozPolloPVP = (appData.especialesPVPs && appData.especialesPVPs.arrozPollo) || 20000;

      // 10. Tilapia en Salsa Marinera con Camarones (Especial - Tilapia 100g $2.500 + Lote Salsa/Camarón 6 porciones: Bolsa camarón 250g $6.000 + Sobre salsa marinera $2.000 + Arroz 110g + Papa Francesa 100g + Ensalada 60g)
      const uTilapia = getCostoUnitario("TILAPIA") || 25.0;
      const uCamarones = getCostoUnitario("CAMARONES") || 24.0;
      const uSalsaMarinera = getCostoUnitario("SALSA MARINERA") || 2000.0;
      const tilapiaMarineraRendLote = 6; // 1 bolsa camarón (250g = $6.000) + 1 sobre salsa marinera ($2.000) = $8.000 ÷ 6 platos ($1.333/plato)
      const tilapiaMarineraBruto = (100 * uTilapia) +
                                   ((250 / tilapiaMarineraRendLote) * uCamarones) +
                                   ((1 / tilapiaMarineraRendLote) * uSalsaMarinera) +
                                   (110 * arrozBlancoUnit) +
                                   (100 * getCostoUnitario("PAPAS FRANCESAS")) +
                                   (60 * ensaladaUnit);
      const tilapiaMarineraComida = Math.round(tilapiaMarineraBruto * 1.10);
      const tilapiaMarineraTotal = tilapiaMarineraComida + lemonCostoLiquidoVaso;
      const tilapiaMarineraPVP = (appData.especialesPVPs && appData.especialesPVPs.tilapiaMarinera) || 20000;

      // 11. Arroz Atollado (#02 Catálogo Especiales • Rendimiento lote 8 platos: 1kg arroz + 500g pechuga + 400g cerdo + 2 chorizos + papa criolla + verduras + hogo)
      const uCerdoBase = getCostoUnitario("CERDO") || 15.0;
      const uResBase = getCostoUnitario("CARNE DE RES") || 26.0;
      const uCremaBase = getCostoUnitario("CREMA DE LECHE") || 14.5;
      const uPapaFrancesa = getCostoUnitario("PAPAS FRANCESAS") || 6.4;
      const arrozAtolladoBatch = (1000 * uArroz) + (500 * uPechuga) + (400 * uCerdoBase) + (2 * uChorizo) + (300 * getCostoUnitario("PAPA CRIOLLA")) + (150 * uArveja) + (150 * uZanahoria) + (250 * hogoUnit) + (30 * uAceite);
      const arrozAtolladoComida = Math.round(arrozAtolladoBatch / 8);
      const arrozAtolladoTotal = arrozAtolladoComida + lemonCostoLiquidoVaso;
      const arrozAtolladoPVP = (appData.especialesPVPs && appData.especialesPVPs.arrozAtollado) || 20000;

      // 12. Bistec a Caballo (#05 Catálogo Especiales • Res 160g en hogo criollo + 1 huevo frito + Arroz 110g + Fríjol 140g + Tajadas 120g + Ensalada 60g)
      const bistecCaballoComida = Math.round(((160 * uResBase) + (60 * hogoUnit) + (1 * getCostoUnitario("HUEVO")) + (110 * arrozBlancoUnit) + (140 * frijolUnit) + (120 * getCostoUnitario("PLATANO MADURO")) + (60 * ensaladaUnit)) * 1.10);
      const bistecCaballoTotal = bistecCaballoComida + lemonCostoLiquidoVaso;
      const bistecCaballoPVP = (appData.especialesPVPs && appData.especialesPVPs.bistecCaballo) || 20000;

      // 13. Chuleta Apanada (#06 Catálogo Especiales • Lomo/chuleta de cerdo apanada 180g + Apanado huevo/miga + Arroz 110g + Papas francesas 100g + Ensalada 60g)
      const chuletaApanadaComida = Math.round(((180 * uCerdoBase) + 450 + (110 * arrozBlancoUnit) + (100 * uPapaFrancesa) + (60 * ensaladaRepolloUnit)) * 1.10);
      const chuletaApanadaTotal = chuletaApanadaComida + lemonCostoLiquidoVaso;
      const chuletaApanadaPVP = (appData.especialesPVPs && appData.especialesPVPs.chuletaApanada) || 20000;

      // 14. Churrasquito Especial (#07 Catálogo Especiales • Corte res 180g a la plancha + Chimichurri 25g + Papas francesas 100g + Arroz 110g + Ensalada 60g, PVP $20.000)
      const churrasquitoEspComida = Math.round(((180 * uResBase) + chimichurriCostoPorcion + (100 * uPapaFrancesa) + (110 * arrozBlancoUnit) + (60 * ensaladaUnit)) * 1.10);
      const churrasquitoEspTotal = churrasquitoEspComida + lemonCostoLiquidoVaso;
      const churrasquitoEspPVP = (appData.especialesPVPs && appData.especialesPVPs.churrasquitoEsp) || 20000;

      // 15. Cordon Bleu (#08 Catálogo Especiales • Pechuga 170g rellena de jamón y queso mozzarella apanada + Salsa bechamel + Arroz 110g + Puré/Papas 100g + Ensalada 60g)
      const cordonBleuComida = Math.round(((170 * uPechuga) + 1150 + (40 * uCremaBase) + (110 * arrozBlancoUnit) + (100 * purePapaUnit) + (60 * ensaladaUnit)) * 1.10);
      const cordonBleuTotal = cordonBleuComida + lemonCostoLiquidoVaso;
      const cordonBleuPVP = (appData.especialesPVPs && appData.especialesPVPs.cordonBleu) || 20000;

      // 16. Crepes de Pollo (#10 Catálogo Especiales • 2 Crepes artesanales + 150g pechuga desmechada + Salsa bechamel/crema y champiñones + Queso gratinado + Ensalada 80g)
      const crepesPolloComida = Math.round(((150 * uPechuga) + (55 * uCremaBase) + 950 + (80 * ensaladaBataviaUnit)) * 1.10);
      const crepesPolloTotal = crepesPolloComida + lemonCostoLiquidoVaso;
      const crepesPolloPVP = (appData.especialesPVPs && appData.especialesPVPs.crepesPollo) || 20000;

      // 17. Pechuga en Salsa de Champiñones (#13 Catálogo Especiales • Pechuga 180g + Salsa cremosa de champiñones 70g + Arroz 110g + Papas francesas 100g + Ensalada 60g)
      const pechugaChampinonesEspComida = Math.round(((180 * uPechuga) + (50 * uCremaBase) + 750 + (110 * arrozBlancoUnit) + (100 * uPapaFrancesa) + (60 * ensaladaUnit)) * 1.10);
      const pechugaChampinonesEspTotal = pechugaChampinonesEspComida + lemonCostoLiquidoVaso;
      const pechugaChampinonesEspPVP = (appData.especialesPVPs && appData.especialesPVPs.pechugaChampinonesEsp) || 20000;

      // 18. Pechuga Gratinada (#14 Catálogo Especiales • Pechuga 180g + Crema de leche + Queso mozzarella gratinado 45g + Arroz 110g + Papas francesas 100g + Ensalada 60g)
      const pechugaGratinadaComida = Math.round(((180 * uPechuga) + (35 * uCremaBase) + 980 + (110 * arrozBlancoUnit) + (100 * uPapaFrancesa) + (60 * ensaladaUnit)) * 1.10);
      const pechugaGratinadaTotal = pechugaGratinadaComida + lemonCostoLiquidoVaso;
      const pechugaGratinadaPVP = (appData.especialesPVPs && appData.especialesPVPs.pechugaGratinada) || 20000;

      // 4. ALMUERZO CORRIENTE BASE
      const almArrozVal = 110 * arrozAlinadoUnit;
      const almEnsaladaVal = 60 * ensaladaUnit;
      const almProteinaVal = 100 * getCostoUnitario("POLLO A LA PLANCHA");
      const almAcompVal = 120 * getCostoUnitario("PATACON");
      const almPrincipioVal = 140 * frijolUnit;
      const almComidaBruto = almArrozVal + almEnsaladaVal + almProteinaVal + almAcompVal + almPrincipioVal;
      const almComidaTotal = almComidaBruto * 1.10;
      const almTotalConBebida = almComidaTotal + lemonCostoLiquidoVaso;
      const almPVP = appData.almPVP || 13000;

      // 5. GASTOS FIJOS OPERACIONALES (Incluye Renta del Local $900.000)
      const rentaTotal = (appData.rentaLocal !== undefined) ? (parseFloat(appData.rentaLocal) || 0) : 900000;
      const nominaTotal = appData.nomina.reduce((acc, n) => acc + (n.valorTurno * n.dias), 0);
      const serviciosTotal = appData.servicios.reduce((acc, s) => acc + s.mensual, 0);
      const extrasTotal = appData.gastosExtras.reduce((acc, e) => acc + e.mensual, 0);
      const gastoFijoMensual = nominaTotal + rentaTotal + serviciosTotal + extrasTotal;
      const gastoFijoDiario = gastoFijoMensual / 22;

      // Promedios ejecutivos (4 platos estándar)
      const ejecPromPVP = (arrozSalteadoPVP + churrasquitoPVP + pechugaPVP + saludablePVP) / 4;
      const ejecPromCosto = (arrozSalteadoTotal + churrasquitoTotal + pechugaTotal + saludableTotal) / 4;
      const ejecPromMargen = ejecPromPVP - ejecPromCosto;

      // Promedios especiales (14 platos especiales oficiales)
      const espPromPVP = (ajiacoPVP + arrozAtolladoPVP + arrozPolloPVP + arrozMixtoPVP + bistecCaballoPVP + chuletaApanadaPVP + churrasquitoEspPVP + cordonBleuPVP + costillaBbqPVP + crepesPolloPVP + tilapiaMarineraPVP + paisaPVP + pechugaChampinonesEspPVP + pechugaGratinadaPVP) / 14;
      const espPromCosto = (ajiacoTotal + arrozAtolladoTotal + arrozPolloTotal + arrozMixtoTotal + bistecCaballoTotal + chuletaApanadaTotal + churrasquitoEspTotal + cordonBleuTotal + costillaBbqTotal + crepesPolloTotal + tilapiaMarineraTotal + paisaTotal + pechugaChampinonesEspTotal + pechugaGratinadaTotal) / 14;
      const espPromMargen = espPromPVP - espPromCosto;

      const almMargen = almPVP - almTotalConBebida;

      return {
        subrecetas: {
          pastaAjo: { nombre: "Pasta de ajo", tipo: "Subreceta", costoBruto: pastaAjoCostoBruto, varMonto: pastaAjoCostoBruto * 0.1, costoTotal: pastaAjoConVar, rend: pastaAjoRend, unit: pastaAjoUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: pastaAjoIngs },
          hogo: { nombre: "Hogo", tipo: "Subreceta", costoBruto: hogoCostoBruto, varMonto: hogoCostoBruto * 0.1, costoTotal: hogoConVar, rend: hogoRend, unit: hogoUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: hogoIngs },
          ensalada: { nombre: "Ensalada de pepino", tipo: "Subreceta", costoBruto: ensaladaCostoBruto, varMonto: ensaladaCostoBruto * 0.1, costoTotal: ensaladaConVar, rend: ensaladaRend, unit: ensaladaUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: ensaladaIngs },
          arrozAlinado: { nombre: "Arroz aliñado / al ajillo", tipo: "Preparación", costoBruto: arrozAlinadoCostoBruto, varMonto: arrozAlinadoCostoBruto * 0.1, costoTotal: arrozAlinadoConVar, rend: arrozAlinadoRend, unit: arrozAlinadoUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: arrozAlinadoIngs },
          arrozSoja: { nombre: "Arroz de soja", tipo: "Preparación", costoBruto: arrozSojaCostoBruto, varMonto: arrozSojaCostoBruto * 0.1, costoTotal: arrozSojaConVar, rend: arrozSojaRend, unit: arrozSojaUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: arrozSojaIngs },
          frijol: { nombre: "Frijol", tipo: "Preparación", costoBruto: frijolCostoBruto, varMonto: frijolCostoBruto * 0.1, costoTotal: frijolConVar, rend: frijolRend, unit: frijolUnit, porcion: 150, costoPorcion: 150 * frijolUnit, pvp: 0, ingredientes: frijolIngs },
          lenteja: { nombre: "Lenteja", tipo: "Preparación", costoBruto: lentejaCostoBruto, varMonto: lentejaCostoBruto * 0.1, costoTotal: lentejaConVar, rend: lentejaRend, unit: lentejaUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: lentejaIngs },
          verduras: { nombre: "Verduras", tipo: "Preparación", costoBruto: verdurasCostoBruto, varMonto: verdurasCostoBruto * 0.1, costoTotal: verdurasConVar, rend: verdurasRend, unit: verdurasUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: verdurasIngs },
          macarrones: { nombre: "Macarrones", tipo: "Preparación", costoBruto: macarronesCostoBruto, varMonto: macarronesCostoBruto * 0.1, costoTotal: macarronesConVar, rend: macarronesRend, unit: macarronesUnit, porcion: 0, costoPorcion: 0, pvp: 0, ingredientes: macarronesIngs },
          chimichurri: { nombre: "Salsa de chimichurri", tipo: "Subreceta", costoBruto: chimichurriCostoBruto, varMonto: chimichurriCostoBruto * 0.1, costoTotal: chimichurriConVar, rend: chimichurriRend, unit: chimichurriUnit, porcion: chimichurriPorcion, costoPorcion: chimichurriCostoPorcion, pvp: 0, ingredientes: chimichurriIngs }
        },
        opcionesMenuDia: {
          arroz: {
            aliñado: { nombre: "Arroz al Ajillo / Aliñado", unit: arrozAlinadoUnit },
            blanco: { nombre: "Arroz Blanco Casero", unit: arrozBlancoUnit },
            fideos: { nombre: "Arroz con Fideos", unit: arrozFideosUnit },
            soja: { nombre: "Arroz de Soja", unit: arrozSojaUnit }
          },
          principio: {
            arveja: { num: "01", nombre: "01. Arveja (140g)", unit: arvejaGuisadaUnit, oficial: true },
            ahuyama: { num: "02", nombre: "02. Auyama (como tal) (140g)", unit: ahuyamaUnit, oficial: true },
            ensalada_fria: { num: "03", nombre: "03. Ensalada fría (140g)", unit: (pastaFriaUnit + ensaladaRusaUnit) / 2, oficial: true },
            espaguetis: { num: "04", nombre: "04. Espaguetis (140g)", unit: espaguetisUnit, oficial: true },
            frijol: { num: "05", nombre: "05. Fríjol (140g)", unit: frijolUnit, oficial: true },
            garbanzo: { num: "06", nombre: "06. Garbanzo (140g)", unit: garbanzoUnit, oficial: true },
            habichuela: { num: "07", nombre: "07. Habichuela (140g)", unit: habichuelaUnit, oficial: true },
            lenteja: { num: "08", nombre: "08. Lentejas (140g)", unit: lentejaUnit, oficial: true },
            macarrones: { num: "09", nombre: "09. Macarrones (140g)", unit: macarronesUnit, oficial: true },
            pure_auyama: { num: "10", nombre: "10. Puré de auyama (140g)", unit: pureAuyamaUnit, oficial: true },
            pure_papa: { num: "11", nombre: "11. Puré de papa (140g)", unit: purePapaUnit, oficial: true },
            // Alias de compatibilidad para menús históricos
            verduras: { num: "07", nombre: "Habichuela / Verduras Guisadas (140g)", unit: verdurasUnit, oficial: false },
            pasta_fria: { num: "03", nombre: "Ensalada / Pasta Fría (140g)", unit: pastaFriaUnit, oficial: false },
            ensalada_rusa: { num: "03", nombre: "Ensalada Fría / Rusa (140g)", unit: ensaladaRusaUnit, oficial: false }
          },
          ensalada: {
            pepino: { nombre: "Ensalada de Pepino / Verde (60g)", unit: ensaladaUnit },
            batavia: { nombre: "Ensalada de Batavia (60g)", unit: ensaladaBataviaUnit },
            repollo: { nombre: "Ensalada de Repollo Morado/Blanco (60g)", unit: ensaladaRepolloUnit },
            roja: { nombre: "Ensalada Roja Remolacha/Zanahoria (60g)", unit: ensaladaRojaUnit }
          },
          sopa: {
            sin: { num: "00", nombre: "Sin Sopa (Solo Bandeja)", costo: 0, oficial: false },
            arroz: { num: "01", nombre: "01. Sopa de arroz (250ml)", costo: sopaArrozPorcion, oficial: true },
            cereales: { num: "02", nombre: "02. Sopa de cereal (250ml)", costo: sopaCerealesPorcion, oficial: true },
            cuchuco: { num: "03", nombre: "03. Sopa de cuchuco (250ml)", costo: sopaCuchucoPorcion, oficial: true },
            guineo: { num: "04", nombre: "04. Sopa de guineo (250ml)", costo: sopaGuineoPorcion, oficial: true },
            mute: { num: "05", nombre: "05. Sopa de mute (250ml)", costo: sopaMutePorcion, oficial: true },
            concha: { num: "06", nombre: "06. Sopa de pastas / concha (250ml)", costo: sopaConchaPorcion, oficial: true },
            platano: { num: "07", nombre: "07. Sopa de plátano (250ml)", costo: sopaPlatanoPorcion, oficial: true },
            verduras: { num: "08", nombre: "08. Sopa de verduras (250ml)", costo: sopaVerdurasPorcion, oficial: true },
            arracacha: { num: "Ex", nombre: "Sopa de arracacha (250ml)", costo: sopaArracachaPorcion, oficial: false }
          }
        },
        almuerzoCorriente: {
          nombre: "Almuerzo corriente (Con Limonada)", tipo: "Almuerzo", costoComida: almComidaTotal, costoBebida: lemonCostoLiquidoVaso, costoTotal: almTotalConBebida, rend: 530, unit: almTotalConBebida / 530, porcion: 530, costoPorcion: almTotalConBebida, pvp: almPVP, margen: almMargen
        },
        ejecutivos: {
          arrozSalteado: { nombre: "Arroz salteado (Con Limonada)", tipo: "Ejecutivo", costoComida: arrozSalteadoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: arrozSalteadoTotal, rend: 690, unit: arrozSalteadoTotal / 690, porcion: 690, costoPorcion: arrozSalteadoTotal, pvp: arrozSalteadoPVP, margen: arrozSalteadoPVP - arrozSalteadoTotal },
          churrasquito: { nombre: "Churrasco Lomo Ancho (Con Limonada)", tipo: "Ejecutivo", costoComida: churrasquitoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: churrasquitoTotal, rend: 500, unit: churrasquitoTotal / 500, porcion: 500, costoPorcion: churrasquitoTotal, pvp: churrasquitoPVP, margen: churrasquitoPVP - churrasquitoTotal },
          pechuga: { nombre: "Pechuga a la plancha (Con Limonada)", tipo: "Ejecutivo", costoComida: pechugaComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: pechugaTotal, rend: 460, unit: pechugaTotal / 460, porcion: 460, costoPorcion: pechugaTotal, pvp: pechugaPVP, margen: pechugaPVP - pechugaTotal },
          saludable: { nombre: "Plato saludable (Con Limonada)", tipo: "Ejecutivo", costoComida: saludableComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: saludableTotal, rend: 630, unit: saludableTotal / 630, porcion: 630, costoPorcion: saludableTotal, pvp: saludablePVP, margen: saludablePVP - saludableTotal },
          paisa: { nombre: "Mini bandeja paisa (Con Limonada)", tipo: "Especial", costoComida: paisaComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: paisaTotal, rend: 560, unit: paisaTotal / 560, porcion: 560, costoPorcion: paisaTotal, pvp: paisaPVP, margen: paisaPVP - paisaTotal },
          ajiaco: { nombre: "Sopa de ajiaco (Con Limonada)", tipo: "Especial", costoComida: ajiacoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: ajiacoTotal, rend: 896, unit: ajiacoTotal / 896, porcion: 896, costoPorcion: ajiacoTotal, pvp: ajiacoPVP, margen: ajiacoPVP - ajiacoTotal },
          promedio: { pvp: ejecPromPVP, costo: ejecPromCosto, margen: ejecPromMargen }
        },
        especiales: {
          ajiaco: { num: "01", nombre: "01. Ajiaco (Con Limonada)", nombreCorto: "01. Ajiaco", tipo: "Especial", costoComida: ajiacoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: ajiacoTotal, rend: 896, unit: ajiacoTotal / 896, porcion: 896, costoPorcion: ajiacoTotal, pvp: ajiacoPVP, margen: ajiacoPVP - ajiacoTotal },
          arrozAtollado: { num: "02", nombre: "02. Arroz atollado (Con Limonada)", nombreCorto: "02. Arroz atollado", tipo: "Especial", costoComida: arrozAtolladoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: arrozAtolladoTotal, rend: 550, unit: arrozAtolladoTotal / 550, porcion: 550, costoPorcion: arrozAtolladoTotal, pvp: arrozAtolladoPVP, margen: arrozAtolladoPVP - arrozAtolladoTotal },
          arrozPollo: { num: "03", nombre: "03. Arroz con pollo (Con Limonada)", nombreCorto: "03. Arroz con pollo", tipo: "Especial", costoComida: arrozPolloComida, costoComidaSinChorizo: arrozPolloSinChorizo, costoBebida: lemonCostoLiquidoVaso, costoTotal: arrozPolloTotal, rend: 578, unit: arrozPolloTotal / 578, porcion: 578, costoPorcion: arrozPolloTotal, pvp: arrozPolloPVP, margen: arrozPolloPVP - arrozPolloTotal },
          arrozMixto: { num: "04", nombre: "04. Arroz mixto (Con Limonada)", nombreCorto: "04. Arroz mixto", tipo: "Especial", costoComida: arrozMixtoComida, costoComidaSinChorizo: arrozMixtoSinChorizo, costoBebida: lemonCostoLiquidoVaso, costoTotal: arrozMixtoTotal, rend: 432, unit: arrozMixtoTotal / 432, porcion: 432, costoPorcion: arrozMixtoTotal, pvp: arrozMixtoPVP, margen: arrozMixtoPVP - arrozMixtoTotal },
          bistecCaballo: { num: "05", nombre: "05. Bistec a caballo (Con Limonada)", nombreCorto: "05. Bistec a caballo", tipo: "Especial", costoComida: bistecCaballoComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: bistecCaballoTotal, rend: 610, unit: bistecCaballoTotal / 610, porcion: 610, costoPorcion: bistecCaballoTotal, pvp: bistecCaballoPVP, margen: bistecCaballoPVP - bistecCaballoTotal },
          chuletaApanada: { num: "06", nombre: "06. Chuleta apanada (Con Limonada)", nombreCorto: "06. Chuleta apanada", tipo: "Especial", costoComida: chuletaApanadaComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: chuletaApanadaTotal, rend: 480, unit: chuletaApanadaTotal / 480, porcion: 480, costoPorcion: chuletaApanadaTotal, pvp: chuletaApanadaPVP, margen: chuletaApanadaPVP - chuletaApanadaTotal },
          churrasquitoEsp: { num: "07", nombre: "07. Churrasquito (Con Limonada)", nombreCorto: "07. Churrasquito", tipo: "Especial", costoComida: churrasquitoEspComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: churrasquitoEspTotal, rend: 475, unit: churrasquitoEspTotal / 475, porcion: 475, costoPorcion: churrasquitoEspTotal, pvp: churrasquitoEspPVP, margen: churrasquitoEspPVP - churrasquitoEspTotal },
          cordonBleu: { num: "08", nombre: "08. Cordon bleu (Con Limonada)", nombreCorto: "08. Cordon bleu", tipo: "Especial", costoComida: cordonBleuComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: cordonBleuTotal, rend: 510, unit: cordonBleuTotal / 510, porcion: 510, costoPorcion: cordonBleuTotal, pvp: cordonBleuPVP, margen: cordonBleuPVP - cordonBleuTotal },
          costillaBbq: { num: "09", nombre: "09. Costilla BBQ (Con Limonada)", nombreCorto: "09. Costilla BBQ", tipo: "Especial", costoComida: costillaBbqComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: costillaBbqTotal, rend: 900, unit: costillaBbqTotal / 900, porcion: 900, costoPorcion: costillaBbqTotal, pvp: costillaBbqPVP, margen: costillaBbqPVP - costillaBbqTotal },
          crepesPollo: { num: "10", nombre: "10. Crepes de pollo (Con Limonada)", nombreCorto: "10. Crepes de pollo", tipo: "Especial", costoComida: crepesPolloComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: crepesPolloTotal, rend: 440, unit: crepesPolloTotal / 440, porcion: 440, costoPorcion: crepesPolloTotal, pvp: crepesPolloPVP, margen: crepesPolloPVP - crepesPolloTotal },
          tilapiaMarinera: { num: "11", nombre: "11. Filete en salsa marinera (Con Limonada)", nombreCorto: "11. Filete en salsa marinera", tipo: "Especial", costoComida: tilapiaMarineraComida, costoComidaBruto: Math.round(tilapiaMarineraBruto), costoBebida: lemonCostoLiquidoVaso, costoTotal: tilapiaMarineraTotal, rend: 470, unit: tilapiaMarineraTotal / 470, porcion: 470, costoPorcion: tilapiaMarineraTotal, pvp: tilapiaMarineraPVP, margen: tilapiaMarineraPVP - tilapiaMarineraTotal },
          paisa: { num: "12", nombre: "12. Mini paisa (Con Limonada)", nombreCorto: "12. Mini paisa", tipo: "Especial", costoComida: paisaComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: paisaTotal, rend: 560, unit: paisaTotal / 560, porcion: 560, costoPorcion: paisaTotal, pvp: paisaPVP, margen: paisaPVP - paisaTotal },
          pechugaChampinonesEsp: { num: "13", nombre: "13. Pechuga en salsa de champiñones (Con Limonada)", nombreCorto: "13. Pechuga en salsa de champiñones", tipo: "Especial", costoComida: pechugaChampinonesEspComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: pechugaChampinonesEspTotal, rend: 520, unit: pechugaChampinonesEspTotal / 520, porcion: 520, costoPorcion: pechugaChampinonesEspTotal, pvp: pechugaChampinonesEspPVP, margen: pechugaChampinonesEspPVP - pechugaChampinonesEspTotal },
          pechugaGratinada: { num: "14", nombre: "14. Pechuga gratinada (Con Limonada)", nombreCorto: "14. Pechuga gratinada", tipo: "Especial", costoComida: pechugaGratinadaComida, costoBebida: lemonCostoLiquidoVaso, costoTotal: pechugaGratinadaTotal, rend: 515, unit: pechugaGratinadaTotal / 515, porcion: 515, costoPorcion: pechugaGratinadaTotal, pvp: pechugaGratinadaPVP, margen: pechugaGratinadaPVP - pechugaGratinadaTotal },
          promedio: { pvp: espPromPVP, costo: espPromCosto, margen: espPromMargen }
        },
        bebidas: {
          lemonLote: { nombre: "Limonada de Panela (Lote 40 Vasos)", tipo: "Bebida Lote", costoTotal: lemonCostoLoteConVar, rend: lemonRendTotal, unit: lemonCostoPorMl, porcion: lemonPorcionVasoMl, costoPorcion: lemonCostoLiquidoVaso, pvp: 0, estado: "Lote de Producción" },
          lemonVaso: { nombre: "Limonada de Panela (Vaso 350ml)", tipo: "Bebida Cortesía", costoTotal: lemonCostoLiquidoVaso, rend: 350, unit: lemonCostoPorMl, porcion: 350, costoPorcion: lemonCostoLiquidoVaso, costoLlevar: lemonCostoTotalLlevar, pvp: 0, estado: "Incluida en Platos ($0)" }
        },
        gastosFijos: {
          nominaTotal,
          rentaTotal,
          serviciosTotal,
          extrasTotal,
          mensual: gastoFijoMensual,
          diario: gastoFijoDiario
        }
      };
    }

    function obtenerCatalogo42Proteinas(modelo) {
      const uPollo = getCostoUnitario("POLLO A LA PLANCHA");
      const uCerdo = getCostoUnitario("CERDO");
      const uRes = getCostoUnitario("CARNE DE RES");
      const uCostillaCerdo = getCostoUnitario("COSTILLA DE CERDO") || 18.5;
      const uHogo = modelo.subrecetas.hogo.unit;
      const uAjo = modelo.subrecetas.pastaAjo.unit;
      const uCrema = getCostoUnitario("CREMA DE LECHE") || 14.5;
      const uNaranja = getCostoUnitario("NARANJA") || 2.78;
      const uAceite = getCostoUnitario("ACEITE") || 5.50;

      return {
        albondigas: { num: "01", cat: "Res", nombre: "01. Albóndigas (100g)", unit: uRes + (0.20 * uHogo) },
        alitas_naranja: { num: "02", cat: "Pollo", nombre: "02. Alitas a la naranja (100g)", unit: uPollo + (0.30 * uNaranja) },
        alitas_miel_mostaza: { num: "03", cat: "Pollo", nombre: "03. Alitas miel mostaza (100g)", unit: uPollo + 2.10 },
        alitas_teriyaki: { num: "04", cat: "Pollo", nombre: "04. Alitas teriyaki (100g)", unit: uPollo + 2.20 },
        carne_desmechada: { num: "05", cat: "Res", nombre: "05. Carne desmechada (100g)", unit: uRes + (0.30 * uHogo) },
        carne_bistec: { num: "06", cat: "Res", nombre: "06. Carne en bistec (100g)", unit: uRes + (0.25 * uHogo) },
        carne_molida: { num: "07", cat: "Res", nombre: "07. Carne molida (100g)", unit: uRes },
        carne_sudada: { num: "08", cat: "Res", nombre: "08. Carne sudada (100g)", unit: uRes + (0.25 * uHogo) },
        cerdo: { num: "09", cat: "Cerdo", nombre: "09. Cerdo a la plancha (100g)", unit: uCerdo },
        cerdo_agridulce: { num: "10", cat: "Cerdo", nombre: "10. Cerdo agridulce (100g)", unit: uCerdo + 1.80 },
        cerdo_asado: { num: "11", cat: "Cerdo", nombre: "11. Cerdo asado (100g)", unit: uCerdo + (0.06 * uAjo) },
        cerdo_bbq: { num: "12", cat: "Cerdo", nombre: "12. Cerdo BBQ (100g)", unit: uCerdo + 1.90 },
        cerdo_pina: { num: "13", cat: "Cerdo", nombre: "13. Cerdo en salsa de piña (100g)", unit: uCerdo + 2.40 },
        cerdo_maracuya: { num: "14", cat: "Cerdo", nombre: "14. Cerdo salsa maracuyá (100g)", unit: uCerdo + 3.50 },
        cerdo_miel_mostaza: { num: "15", cat: "Cerdo", nombre: "15. Cerdo salsa miel mostaza (100g)", unit: uCerdo + 2.20 },
        cerdo_teriyaki: { num: "16", cat: "Cerdo", nombre: "16. Cerdo teriyaki (100g)", unit: uCerdo + 2.30 },
        chuleta_apanada: { num: "17", cat: "Cerdo", nombre: "17. Chuleta apanada (100g)", unit: uCerdo + 2.80 },
        costillas_agridulce: { num: "18", cat: "Cerdo", nombre: "18. Costillas salsa agridulce (100g)", unit: uCostillaCerdo + 2.00 },
        estofado_costilla_res: { num: "19", cat: "Res", nombre: "19. Estofado costilla res (100g)", unit: (uRes * 0.85) + (0.25 * uHogo) },
        estofado_res: { num: "20", cat: "Res", nombre: "20. Estofado de res (100g)", unit: uRes + (0.28 * uHogo) },
        fajitas_cerdo: { num: "21", cat: "Cerdo", nombre: "21. Fajitas de cerdo (100g)", unit: uCerdo + (0.15 * getCostoUnitario("PIMENTON")) + (0.15 * getCostoUnitario("CEBOLLA CABEZONA")) },
        higado_bistec: { num: "22", cat: "Res", nombre: "22. Hígado en bistec (100g)", unit: (uRes * 0.72) + (0.25 * uHogo) },
        higado_encebollado: { num: "23", cat: "Res", nombre: "23. Hígado encebollado (100g)", unit: (uRes * 0.72) + (0.25 * getCostoUnitario("CEBOLLA CABEZONA")) },
        pollo: { num: "24", cat: "Pollo", nombre: "24. Pechuga a la plancha (100g)", unit: uPollo },
        pechuga_ajillo: { num: "25", cat: "Pollo", nombre: "25. Pechuga al ajillo (100g)", unit: uPollo + (0.08 * uAjo) },
        pechuga_champinones: { num: "26", cat: "Pollo", nombre: "26. Pechuga en salsa de champiñones (100g)", unit: uPollo + (0.20 * uCrema) + 2.20 },
        pernil_apanado: { num: "27", cat: "Pollo", nombre: "27. Pernil apanado (100g)", unit: uPollo + 2.50 },
        pernil_mostaza: { num: "28", cat: "Pollo", nombre: "28. Pernil en salsa mostaza (100g)", unit: uPollo + 2.10 },
        pollo_cocacola: { num: "29", cat: "Pollo", nombre: "29. Pollo a la Coca-Cola (100g)", unit: uPollo + 1.80 },
        sobrebarriga_salsa: { num: "30", cat: "Res", nombre: "30. Sobrebarriga en salsa (100g)", unit: (uRes * 0.92) + (0.30 * uHogo) },
        pollo_jardinera: { num: "31", cat: "Pollo", nombre: "31. Pollo a la jardinera (100g)", unit: uPollo + (0.15 * getCostoUnitario("ZANAHORIA")) + (0.10 * getCostoUnitario("ARVEJA")) },
        pollo_apanado: { num: "32", cat: "Pollo", nombre: "32. Pollo apanado (100g)", unit: uPollo + 3.00 },
        pollo_dorado: { num: "33", cat: "Pollo", nombre: "33. Pollo dorado (100g)", unit: uPollo + (0.08 * uAceite) },
        pollo_salsa_naranja: { num: "34", cat: "Pollo", nombre: "34. Pollo en salsa de naranja (100g)", unit: uPollo + (0.35 * uNaranja) },
        pollo_salsa_tocineta: { num: "35", cat: "Pollo", nombre: "35. Pollo en salsa tocineta (100g)", unit: uPollo + (0.18 * uCrema) + 2.50 },
        pollo_frito: { num: "36", cat: "Pollo", nombre: "36. Pollo frito (100g)", unit: uPollo + (0.10 * uAceite) },
        pollo_naranja: { num: "37", cat: "Pollo", nombre: "37. Pollo naranja (100g)", unit: uPollo + (0.30 * uNaranja) },
        pollo_sudado: { num: "38", cat: "Pollo", nombre: "38. Pollo sudado (100g)", unit: uPollo + (0.25 * uHogo) },
        res: { num: "39", cat: "Res", nombre: "39. Res a la plancha (100g)", unit: uRes },
        res_champinones: { num: "40", cat: "Res", nombre: "40. Res en champiñones (100g)", unit: uRes + (0.20 * uCrema) + 2.20 },
        res_encebollada: { num: "41", cat: "Res", nombre: "41. Res encebollada (100g)", unit: uRes + (0.20 * uHogo) },
        res_sudada: { num: "42", cat: "Res", nombre: "42. Res sudada (100g)", unit: uRes + (0.25 * uHogo) }
      };
    }

    function obtenerInfoProteinaCorrientazo(key, modelo) {
      const catalogo = obtenerCatalogo42Proteinas(modelo);
      return catalogo[key] || catalogo.pollo;
    }

    const COMPRAS_SEMANA_1 = [
      { fecha: "05.10.26", cat: "Aseo", desc: "Contenedor y salsero para despacho", prov: "Plásticos", pago: "Efectivo", val: 16500, dest: "Empaques" },
      { fecha: "05.10.26", cat: "Extras", desc: "Talonario y notas de comanda", prov: "Papelería Medellín", pago: "Efectivo", val: 16300, dest: "Administración" },
      { fecha: "06.10.26", cat: "Cocina", desc: "Mercado semanal de verduras y abarrotes", prov: "Cinco Menos", pago: "Efectivo", val: 97766, dest: "Cocina" },
      { fecha: "06.10.26", cat: "Cocina", desc: "Picante", prov: "Ara", pago: "Transferencia", val: 8000, dest: "Cocina" },
      { fecha: "06.10.26", cat: "Aseo", desc: "Bolsas basura 70x100 ($4.5k) + Lavaloza y limpia piso Ara ($17.6k)", prov: "Bolsas / Ara", pago: "Ef/Transf", val: 22100, dest: "Limpieza" },
      { fecha: "06.10.26", cat: "Bebidas", desc: "Agua 18L ($5.000) + Bolsa de hielo ($8.000)", prov: "Agua / Hielo", pago: "Efectivo", val: 13000, dest: "Bebidas" },
      { fecha: "07.10.26", cat: "Cocina", desc: "Mercado de reposición carnes y frescos", prov: "Cinco Menos", pago: "Efectivo", val: 172000, dest: "Cocina" },
      { fecha: "07.10.26", cat: "Cocina", desc: "Habichuela ($2.4k) + Cuchuco ($2.2k) + Perejil ($1.0k)", prov: "San Pedro / Fruver / Diego Fdo", pago: "Efectivo", val: 5600, dest: "Cocina" },
      { fecha: "07.10.26", cat: "Bebidas", desc: "1L Limón zumo concentrado", prov: "Pulpimorena", pago: "Efectivo", val: 11200, dest: "Bebidas" },
      { fecha: "07.10.26", cat: "Aseo", desc: "Delantal, desengrasante, lavaloza, esponja ($33.2k) + Jabón y límpido ($16k)", prov: "Popular / CaosQuímicos", pago: "Efectivo", val: 49200, dest: "Higiene" },
      { fecha: "07.10.26", cat: "Extras", desc: "Pendón publicitario de Almuerzos", prov: "Centro", pago: "Efectivo", val: 20000, dest: "Mercadeo" },
      { fecha: "08.10.26", cat: "Cocina", desc: "Aceite, salsas de preparación", prov: "Popular", pago: "Efectivo", val: 35050, dest: "Cocina" },
      { fecha: "08.10.26", cat: "Bebidas", desc: "2 Botellones de agua para almuerzo", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
      { fecha: "08.10.26", cat: "Aseo", desc: "Tarros organizadores / salseros", prov: "Airm", pago: "Efectivo", val: 9400, dest: "Cocina" },
      { fecha: "09.10.26", cat: "Aseo", desc: "Bolsas y servilletas", prov: "Plásticos", pago: "Efectivo", val: 29500, dest: "Empaques" },
      { fecha: "09.10.26", cat: "Extras", desc: "Dulces de cortesía", prov: "La Rosa", pago: "Efectivo", val: 16500, dest: "Servicio" },
      { fecha: "10.10.26", cat: "Cocina", desc: "Mercado de fin de semana ($101.200) + Cebolla Ara ($2.100)", prov: "Cinco Menos / Ara", pago: "Efectivo", val: 103300, dest: "Cocina" }
    ];

    // 19 Compras Operativas Reales Auditadas en Notion para Semana 2 (12 al 17 de Octubre de 2026) = $782.384 COP
    const COMPRAS_SEMANA_2 = [
      { fecha: "12.10.26", cat: "Extras", desc: "Tostana (Reunión POS)", prov: "Reunión POS", pago: "Efectivo", val: 22000, dest: "Administración" },
      { fecha: "13.10.26", cat: "Cocina", desc: "Mercado general", prov: "Cinco Menos", pago: "Transferencia", val: 169263, dest: "Cocina" },
      { fecha: "13.10.26", cat: "Cocina", desc: "Salsa BBQ y crema de leche", prov: "Salsamentaria", pago: "Efectivo", val: 26300, dest: "Cocina" },
      { fecha: "13.10.26", cat: "Cocina", desc: "Cilantro", prov: "Popular", pago: "Efectivo", val: 2600, dest: "Cocina" },
      { fecha: "13.10.26", cat: "Bebidas", desc: "1 botellón de agua", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "13.10.26", cat: "Aseo", desc: "Bolsas de papel", prov: "Plásticos", pago: "Efectivo", val: 13500, dest: "Empaques" },
      { fecha: "14.10.26", cat: "Cocina", desc: "Mercado general", prov: "Cinco Menos", pago: "Efectivo", val: 165802, dest: "Cocina" },
      { fecha: "14.10.26", cat: "Cocina", desc: "Leche", prov: "Ara", pago: "Efectivo", val: 3550, dest: "Cocina" },
      { fecha: "14.10.26", cat: "Bebidas", desc: "2L Zumo de limón", prov: "Zumo", pago: "Efectivo", val: 22400, dest: "Bebidas" },
      { fecha: "14.10.26", cat: "Bebidas", desc: "Botellón de agua", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "14.10.26", cat: "Aseo", desc: "Paquetes de cubiertos", prov: "Plásticos", pago: "Efectivo", val: 4500, dest: "Empaques" },
      { fecha: "15.10.26", cat: "Cocina", desc: "Mercado general", prov: "Cinco Menos", pago: "Efectivo", val: 185529, dest: "Cocina" },
      { fecha: "15.10.26", cat: "Cocina", desc: "Carne", prov: "Cinco Menos", pago: "Efectivo", val: 91100, dest: "Cocina" },
      { fecha: "15.10.26", cat: "Cocina", desc: "4L de hueso", prov: "Popular", pago: "Efectivo", val: 5650, dest: "Cocina" },
      { fecha: "15.10.26", cat: "Aseo", desc: "40 Cubiertos", prov: "Plásticos", pago: "Efectivo", val: 18000, dest: "Empaques" },
      { fecha: "16.10.26", cat: "Cocina", desc: "Chorizo (Platos Especiales)", prov: "Salsamentaria", pago: "Efectivo", val: 17500, dest: "Cocina" },
      { fecha: "16.10.26", cat: "Cocina", desc: "Zumo Limón", prov: "Pulpimorena", pago: "Efectivo", val: 11200, dest: "Cocina" },
      { fecha: "16.10.26", cat: "Cocina", desc: "Agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Cocina" },
      { fecha: "16.10.26", cat: "Cocina", desc: "Encendedor", prov: "Ara", pago: "Transferencia", val: 5490, dest: "Cocina" }
    ];

    // 39 Compras Operativas Reales Auditadas en Notion para Semana 3 (19 al 24 de Octubre de 2026) = $1.452.368 COP
    const COMPRAS_SEMANA_3 = [
      { fecha: "19.10.26", cat: "Cocina", desc: "Mercado general inicio de semana", prov: "Cinco Menos", pago: "Efectivo", val: 146050, dest: "Cocina" },
      { fecha: "19.10.26", cat: "Cocina", desc: "Churrasco (Ejecutivos)", prov: "Barcino Carnes", pago: "Efectivo", val: 33440, dest: "Cocina" },
      { fecha: "19.10.26", cat: "Cocina", desc: "Ahuyama e insumos cocina", prov: "Ahuyama", pago: "Efectivo", val: 9000, dest: "Cocina" },
      { fecha: "19.10.26", cat: "Bebidas", desc: "Botellón de agua", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "19.10.26", cat: "Aseo", desc: "Límpido y jabón loza (Lote 1)", prov: "CoasQuimicos", pago: "Efectivo", val: 34000, dest: "Higiene" },
      { fecha: "19.10.26", cat: "Aseo", desc: "Límpido y jabón loza (Lote 2)", prov: "Coas Quimicos", pago: "Efectivo", val: 34000, dest: "Higiene" },
      { fecha: "19.10.26", cat: "Extras", desc: "Dulces de cortesía clientes", prov: "Ara", pago: "Efectivo", val: 9000, dest: "Servicio" },
      { fecha: "20.10.26", cat: "Cocina", desc: "Recibo 0008: Papa pastusa, criolla, tallo, arveja, zanahoria, tomate, ajo, panela, hierbas", prov: "D.P.P. El Nevado (Surabastos)", pago: "Efectivo", val: 88000, dest: "Cocina" },
      { fecha: "20.10.26", cat: "Cocina", desc: "Proteínas y fruver plaza: 2 pechugas ($23.2k), 10 res ($26k), 10 cerdo ($15k), plátanos y tomate", prov: "Plaza Central / Carnes", pago: "Efectivo", val: 86200, dest: "Cocina" },
      { fecha: "20.10.26", cat: "Cocina", desc: "Fríjol 460grs x 5 Unidades", prov: "Popular", pago: "Transferencia", val: 17450, dest: "Cocina" },
      { fecha: "20.10.26", cat: "Cocina", desc: "Leche", prov: "Ara", pago: "Transferencia", val: 3050, dest: "Cocina" },
      { fecha: "20.10.26", cat: "Bebidas", desc: "2L Zumo de limón natural", prov: "Limón", pago: "Efectivo", val: 22400, dest: "Bebidas" },
      { fecha: "20.10.26", cat: "Bebidas", desc: "2Kg Panela / Insumos bebida", prov: "Memo Surabastos", pago: "Efectivo", val: 10000, dest: "Bebidas" },
      { fecha: "21.10.26", cat: "Cocina", desc: "Mercado general mitad de semana", prov: "Cinco Menos", pago: "Efectivo", val: 176800, dest: "Cocina" },
      { fecha: "21.10.26", cat: "Cocina", desc: "3 CocaCola", prov: "Gastrobar Amante", pago: "Efectivo", val: 7500, dest: "Cocina" },
      { fecha: "21.10.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "21.10.26", cat: "Aseo", desc: "Empaques para llevar", prov: "Arim", pago: "Efectivo", val: 34000, dest: "Empaques" },
      { fecha: "21.10.26", cat: "Aseo", desc: "Desengrasante industrial", prov: "Desengrasante", pago: "Transferencia", val: 12000, dest: "Higiene" },
      { fecha: "21.10.26", cat: "Aseo", desc: "Cinta y marcador para comandas", prov: "Cinta / Marcador", pago: "Efectivo", val: 7000, dest: "Empaques" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Carnes res y cerdo", prov: "Barcino", pago: "Efectivo", val: 168200, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Mercado fruver (Papa criolla/pastusa)", prov: "El Nevado", pago: "Efectivo", val: 58800, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Crema de Leche (Especial Ajiaco)", prov: "Salsamentaria SurAbastos", pago: "Efectivo", val: 14500, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Aguacate x 3 unidades", prov: "Fruver", pago: "Efectivo", val: 13000, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Panela 2Kg", prov: "Surabastos", pago: "Efectivo", val: 10000, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Mazorcas x 4 unds (15 porciones Ajiaco)", prov: "Fruver", pago: "Efectivo", val: 6000, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Guasca atado completo (Especial Ajiaco)", prov: "Fruver", pago: "Efectivo", val: 3000, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Cocina", desc: "Cuchuco", prov: "Salsamentaria SurAbastos", pago: "Efectivo", val: 1800, dest: "Cocina" },
      { fecha: "22.10.26", cat: "Aseo", desc: "Bolsas y sopera (Despacho Ajiaco)", prov: "Arim", pago: "Efectivo", val: 23800, dest: "Empaques" },
      { fecha: "22.10.26", cat: "Extras", desc: "Repuesto / Mantenimiento Pitadora", prov: "Pitadora", pago: "Efectivo", val: 15000, dest: "Mantenimiento" },
      { fecha: "23.10.26", cat: "Cocina", desc: "Fríjol reposición", prov: "Popular", pago: "Efectivo", val: 7900, dest: "Cocina" },
      { fecha: "23.10.26", cat: "Aseo", desc: "Cubiertos, bolsas y empaque", prov: "Plásticos G Desechables", pago: "Efectivo", val: 30000, dest: "Empaques" },
      { fecha: "24.10.26", cat: "Cocina", desc: "Carnes para récord de sábado (66 platos)", prov: "Barcino", pago: "Efectivo", val: 128300, dest: "Cocina" },
      { fecha: "24.10.26", cat: "Cocina", desc: "Mercado de sábado", prov: "Cinco Menos", pago: "Efectivo", val: 54918, dest: "Cocina" },
      { fecha: "24.10.26", cat: "Cocina", desc: "Salsa BBQ", prov: "Ara", pago: "Efectivo", val: 16900, dest: "Cocina" },
      { fecha: "24.10.26", cat: "Aseo", desc: "Contenedores J1 / Plásticos / Soperas", prov: "Arim", pago: "Efectivo", val: 61800, dest: "Empaques" },
      { fecha: "24.10.26", cat: "Aseo", desc: "Paquetes de bolsas domicilio", prov: "Arim", pago: "Efectivo", val: 61200, dest: "Empaques" },
      { fecha: "24.10.26", cat: "Aseo", desc: "Cinta empaque", prov: "Cinta", pago: "Efectivo", val: 4800, dest: "Empaques" },
      { fecha: "24.10.26", cat: "Extras", desc: "Pago Recibo de Luz (Octubre)", prov: "Servicios Públicos", pago: "Efectivo", val: 52000, dest: "Servicios" }
    ];

    const COMPRAS_SEMANA_4 = [
      { fecha: "25.10.26", cat: "Cocina", desc: "Postres 104 unds", prov: "Natalia", pago: "Transferencia", val: 31200, dest: "Cocina" },
      { fecha: "25.10.26", cat: "Cocina", desc: "Frijol, limpiones, pasta", prov: "Popular", pago: "Transferencia", val: 23150, dest: "Cocina" },
      { fecha: "25.10.26", cat: "Cocina", desc: "2 botellones agua cocina", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Cocina" },
      { fecha: "25.10.26", cat: "Extras", desc: "Máscaras decoración Halloween", prov: "Halloween", pago: "Transferencia", val: 58000, dest: "Ambientación" },
      { fecha: "26.10.26", cat: "Cocina", desc: "Carne de res y cerdo", prov: "Barcino", pago: "Efectivo", val: 188000, dest: "Cocina" },
      { fecha: "26.10.26", cat: "Cocina", desc: "Mercado general", prov: "Cinco Menos", pago: "Efectivo", val: 61178, dest: "Cocina" },
      { fecha: "26.10.26", cat: "Cocina", desc: "Maíz y Papas", prov: "Salsamentaria", pago: "Efectivo", val: 29300, dest: "Cocina" },
      { fecha: "26.10.26", cat: "Cocina", desc: "Aceite cocina", prov: "D1", pago: "Transferencia", val: 20000, dest: "Cocina" },
      { fecha: "26.10.26", cat: "Cocina", desc: "2Lb de tomate", prov: "Ara", pago: "Efectivo", val: 6000, dest: "Cocina" },
      { fecha: "26.10.26", cat: "Aseo", desc: "40 unds de cubiertos", prov: "Plásticos", pago: "Efectivo", val: 18000, dest: "Empaques" },
      { fecha: "26.10.26", cat: "Extras", desc: "2 paquetes mentas", prov: "La Rosa", pago: "Transferencia", val: 16600, dest: "Atención" },
      { fecha: "26.10.26", cat: "Extras", desc: "Publicidad WhatsApp", prov: "Meta", pago: "Transferencia", val: 12500, dest: "Marketing" },
      { fecha: "27.10.26", cat: "Cocina", desc: "Recibo 0049: Tallo, hierbas, arveja, limón, tomate, arracacha, ahuyama, batavia, apio", prov: "D.P.P. El Nevado", pago: "Efectivo", val: 91300, dest: "Cocina" },
      { fecha: "27.10.26", cat: "Cocina", desc: "Recibo 0050: Papa pastusa, pimentón, zanahoria, batavia, criolla, aguacate, yuca", prov: "D.P.P. El Nevado", pago: "Efectivo", val: 73000, dest: "Cocina" },
      { fecha: "27.10.26", cat: "Cocina", desc: "Factura PUVE13990: Ala/pernil pollo (4kg @ $7k), molida (1.1kg), cerdo (1.1kg), hueso (1.9kg)", prov: "El Barcino", pago: "Efectivo", val: 79955, dest: "Cocina" },
      { fecha: "27.10.26", cat: "Cocina", desc: "Plátanos, Miel, Panela, Bicarbonato", prov: "Popular", pago: "Transferencia", val: 58300, dest: "Cocina" },
      { fecha: "27.10.26", cat: "Bebidas", desc: "2L Zumo de limón", prov: "Pulpo morena", pago: "Efectivo", val: 22400, dest: "Bebidas" },
      { fecha: "28.10.26", cat: "Cocina", desc: "Factura PUVE14058: Pernil pollo (2.4kg @ $10k), res fina (1kg @ $33k), cerdo (1.55kg @ $15k)", prov: "El Barcino", pago: "Efectivo", val: 80250, dest: "Cocina" },
      { fecha: "28.10.26", cat: "Cocina", desc: "Factura PUVE14116: Pernil (3.75kg), pechuga (2.7kg @ $18k), res fina (1.6kg @ $33k), cerdo (0.6kg)", prov: "El Barcino", pago: "Efectivo", val: 142500, dest: "Cocina" },
      { fecha: "28.10.26", cat: "Cocina", desc: "Salsa Champiñones", prov: "Salsamentaria", pago: "Transferencia", val: 5000, dest: "Cocina" },
      { fecha: "28.10.26", cat: "Cocina", desc: "Cereales", prov: "Merkar", pago: "Efectivo", val: 4600, dest: "Cocina" },
      { fecha: "28.10.26", cat: "Cocina", desc: "Leche 1 bolsa", prov: "Ara", pago: "Efectivo", val: 3550, dest: "Cocina" },
      { fecha: "28.10.26", cat: "Bebidas", desc: "Botellón Agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "28.10.26", cat: "Aseo", desc: "Jabones aseo", prov: "D1", pago: "Transferencia", val: 14240, dest: "Higiene" },
      { fecha: "29.10.26", cat: "Cocina", desc: "Mercado de verduras y abarrotes", prov: "Cinco Menos", pago: "Efectivo", val: 92100, dest: "Cocina" },
      { fecha: "29.10.26", cat: "Cocina", desc: "Frijoles NIMA", prov: "Popular", pago: "Transferencia", val: 7900, dest: "Cocina" },
      { fecha: "29.10.26", cat: "Cocina", desc: "Aguacate fresco", prov: "Aguacate", pago: "Efectivo", val: 6400, dest: "Cocina" },
      { fecha: "29.10.26", cat: "Bebidas", desc: "Botellón Agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
      { fecha: "30.10.26", cat: "Cocina", desc: "Carnes de res y cerdo", prov: "El Barcino", pago: "Efectivo", val: 74700, dest: "Cocina" },
      { fecha: "30.10.26", cat: "Cocina", desc: "Mercado de verduras y abarrotes", prov: "Cinco Menos", pago: "Efectivo", val: 65600, dest: "Cocina" },
      { fecha: "30.10.26", cat: "Aseo", desc: "J1/bolsas 10kg/porta cubiertos", prov: "Arim", pago: "Efectivo", val: 68900, dest: "Empaques" },
      { fecha: "31.10.26", cat: "Cocina", desc: "Carnes para almuerzos y Mini Paisa", prov: "El Barcino", pago: "Efectivo", val: 119900, dest: "Cocina" },
      { fecha: "31.10.26", cat: "Cocina", desc: "Mercado y verduras cierre de mes", prov: "Cinco Menos", pago: "Efectivo", val: 47500, dest: "Cocina" },
      { fecha: "31.10.26", cat: "Aseo", desc: "Bolsas aluminio y cubiertos", prov: "Arim", pago: "Efectivo", val: 22600, dest: "Empaques" },
      { fecha: "31.10.26", cat: "Cocina", desc: "Batavia fresca", prov: "Ara", pago: "Efectivo", val: 5000, dest: "Cocina" },
      { fecha: "31.10.26", cat: "Cocina", desc: "Lechuga fresca", prov: "Ara", pago: "Efectivo", val: 5000, dest: "Cocina" }
    ];
    const AUDITORIA_DATA = {
      octubre: {
        nombre: "Octubre 2026",
        tipo: "Auditado Real en Notion",
        semanas: {
          1: {
            nombreSemana: "Semana 1: 05 al 10 Octubre (Auditada Real • 172 Platos)",
            subtituloSemana: "Semana 1 (Lunes 05 al Sábado 10 de Octubre de 2026)",
            cierre: "10.10.2026 • 23:25",
            resumenPlatos: "172 Almuerzos servidos en 6 jornadas operativas (Prom: 28.7 platos/día)",
            superavitBadge: "Superávit Neto: +$637.484 COP (+24.10%)",
            margenBrutoBadge: "Margen Bruto: 82.69%",
            liquidezBadge: "Liquidez Caja: $593.727 COP",
            badgePico: "Pico el Sábado: 34 Platos",
            cajaFisica: 336400,
            bancosDigital: 257327,
            liquidezTotal: 593727,
            kpi: {
              ventas: 2644900,
              ventasSub: "172 almuerzos servidos en 6 días (Efectivo: $1.327,4k | Transf: $1.317,5k)",
              corrPlatos: 147,
              corrSub: "$1.938.000 COP recaudados (73.3% de ventas • prom. $13.180/plato)",
              ejecPlatos: 25,
              ejecLabel: "Ejecutivos",
              ejecValText: "25 Platos",
              ejecSub: "$606.000 COP recaudados (22.9% de ventas • prom. $24.240/plato)",
              foodCostPct: 17.31,
              foodCostSub: "$457.916 COP en comida y bebidas consumidas (¡Meta estándar era 28%!)",
              laborCostPct: 51.80,
              laborCostSub: "$1.370.000 COP (4 colaboradores: Fabio, Martha, Karen, Jeydy)",
              utilidad: 637484,
              utilidadSub: "+24.10% margen neto semanal tras cubrir compras, nómina y extras",
              liquidez: 593727,
              liquidezSub: "Caja efectivo físico ($336.400) + Cuentas digitales Bancos ($257.327)",
              capex: 2703670,
              capexSub: "Menaje cocina ($2.010k) + dotación Rimax ($487k) + stock desechables ($206k)"
            },
            pnl: {
              ventas: 2644900,
              efectivo: 1327400,
              transf: 1317500,
              corrVal: 1938000,
              corrPlatos: 147,
              ejecVal: 606000,
              ejecPlatos: 25,
              espVal: 0,
              espPlatos: 0,
              empaques: 66000,
              ajustes: 34900,
              ajustesDetalle: "Diferencia neta positiva en el recaudo diario",
              costoMateriaPrima: 457916,
              foodCostPct: 17.31,
              alimentosCocina: 421716,
              alimentosCocinaDetalle: "Cinco Menos ($370.966), Popular ($35k), San Pedro, Ara, perejil",
              bebidas: 36200,
              bebidasDetalle: "Agua 18L ($5k), 2 botellones ($12k), hielo ($8k), limón ($11.2k)",
              utilidadBruta: 2186984,
              margenBrutoPct: 82.69,
              nomina: 1370000,
              laborCostPct: 51.80,
              nominaDetalle: "Fabio ($450k), Jeydy ($390k), Martha ($280k), Karen ($250k)",
              aseo: 126700,
              aseoDetalle: "Contenedor/salsero, bolsas, lavaloza, Popular, tarros, servilletas",
              extras: 52800,
              extrasDetalle: "Pendón Centro ($20k), talonarios Medellín ($16.3k), dulces La Rosa ($16.5k)",
              utilidadNeta: 637484,
              margenNetoPct: 24.10
            },
            ventasDiarias: [
              { fecha: "05.10.26", dia: "Lunes", corr: 22, vCorr: 286000, ejec: 5, vEjec: 133000, esp: 0, vEsp: 0, emp: 22000, adic: 0, efec: 274000, transf: 179000, total: 453000, platos: 27, mix: "Buen Arranque", mixBadge: "badge-good" },
              { fecha: "06.10.26", dia: "Martes", corr: 23, vCorr: 299000, ejec: 1, vEjec: 32000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 136000, transf: 199000, total: 335000, platos: 24, mix: "Mayoría Corriente", mixBadge: "badge-info" },
              { fecha: "07.10.26", dia: "Miércoles", corr: 25, vCorr: 325000, ejec: 2, vEjec: 64000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 119000, transf: 269000, total: 388000, platos: 27, mix: "Estable", mixBadge: "badge-info" },
              { fecha: "08.10.26", dia: "Jueves", corr: 26, vCorr: 365000, ejec: 2, vEjec: 57000, esp: 0, vEsp: 0, emp: 8000, adic: 0, efec: 264000, transf: 166000, total: 430000, platos: 28, mix: "Crecimiento", mixBadge: "badge-good" },
              { fecha: "09.10.26", dia: "Viernes", corr: 24, vCorr: 312000, ejec: 8, vEjec: 175000, esp: 0, vEsp: 0, emp: 18000, adic: 0, efec: 181000, transf: 337500, total: 518500, platos: 32, mix: "Pico Ejecutivos", mixBadge: "badge-good" },
              { fecha: "10.10.26", dia: "Sábado", corr: 27, vCorr: 351000, ejec: 7, vEjec: 145000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 353400, transf: 167000, total: 520400, platos: 34, mix: "🏆 Récord Semanal", mixBadge: "badge-good" }
            ],
            compras: COMPRAS_SEMANA_1,
            nominaDiaria: [
              { fecha: "05.10.26", dia: "Lunes", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "57.4%", eval: "Alto", evalBadge: "badge-cost-warn" },
              { fecha: "06.10.26", dia: "Martes", fabio: "$ 90.000", martha: "- (Descanso)", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "59.7%", eval: "Alto", evalBadge: "badge-cost-warn" },
              { fecha: "07.10.26", dia: "Miércoles", fabio: "$ 90.000", martha: "$ 40.000 (1/2 turno)", karen: "$ 50.000", jeydy: "$ 60.000", total: 240000, pct: "61.9%", eval: "Pico %", evalBadge: "badge-cost-bad" },
              { fecha: "08.10.26", dia: "Jueves", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "60.5%", eval: "Alto", evalBadge: "badge-cost-bad" },
              { fecha: "09.10.26", dia: "Viernes", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "50.1%", eval: "Moderado", evalBadge: "badge-cost-warn" },
              { fecha: "10.10.26", dia: "Sábado", fabio: "- (Descanso)", martha: "$ 60.000", karen: "-", jeydy: "$ 90.000", total: 150000, pct: "28.8%", eval: "⭐ Óptimo (34 platos)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>🏆 Eficiencia Demostrada del Sábado (Labor Cost al 28.8%):</strong><br>El sábado se despacharon <strong>34 platos</strong> (el récord de la semana) con solo dos colaboradoras (Martha $60k + Jeydy $90k = $150.000 COP de nómina). La nómina representó exactamente el <strong>28.8% de los $520.400 COP recaudados</strong>, demostrando que con mayor volumen de platos el costo de personal baja a niveles saludables.`
          },
          2: {
            nombreSemana: "Semana 2: 12 al 17 Octubre (Auditada Real • 157 Platos)",
            subtituloSemana: "Semana 2 (Martes 13 al Sábado 17 de Octubre de 2026 • Lunes 12 Festivo)",
            cierre: "24.10.2026 • 23:45",
            resumenPlatos: "157 Almuerzos servidos en 5 jornadas operativas (Prom: 31.4 platos/día)",
            superavitBadge: "Superávit Neto: +$194.216 COP (+8.53%)",
            margenBrutoBadge: "Margen Bruto: 68.18%",
            liquidezBadge: "Liquidez Caja: $517.563 COP",
            badgePico: "🏆 Récord Viernes: 43 Platos ($640.000)",
            cajaFisica: 341900,
            bancosDigital: 175663,
            liquidezTotal: 517563,
            kpi: {
              ventas: 2276600,
              ventasSub: "157 almuerzos en 5 días operados (Efectivo: $1.375,6k | Transf: $901k)",
              corrPlatos: 139,
              corrSub: "$1.794.000 COP recaudados (78.8% de ventas • prom. $12.906/plato)",
              ejecPlatos: 18,
              ejecLabel: "Especiales (11) & Ejecutivos (7)",
              ejecValText: "18 Platos (11 Esp + 7 Ejec)",
              ejecSub: "$401.000 COP ($220.000 en 11 Especiales + $181.000 en 7 Ejecutivos)",
              foodCostPct: 31.82,
              foodCostSub: "$724.384 COP (Cocina $689.984 + Bebidas $34.400; stock Cinco Menos $611.7k)",
              laborCostPct: 57.10,
              laborCostSub: "$1.300.000 COP en 5 días (Viernes 40.6% y Sábado 40.9% en rango óptimo)",
              utilidad: 194216,
              utilidadSub: "+8.53% margen neto semanal (Acumulado Sem 1+2: +$831.700 COP)",
              liquidez: 517563,
              liquidezSub: "Caja efectivo físico ($341.900) + Cuentas digitales Banco ($175.663)",
              capex: 2703670,
              capexSub: "Menaje cocina ($2.010k) + dotación Rimax ($487k) + stock desechables ($206k)"
            },
            pnl: {
              ventas: 2276600,
              efectivo: 1375600,
              transf: 901000,
              corrVal: 1794000,
              corrPlatos: 139,
              ejecVal: 181000,
              ejecPlatos: 7,
              espVal: 220000,
              espPlatos: 11,
              empaques: 45000,
              ajustes: 36600,
              ajustesDetalle: "Adiciones registradas ($4.500 Jueves) + diferencial positivo en arqueo ($32.100)",
              costoMateriaPrima: 724384,
              foodCostPct: 31.82,
              alimentosCocina: 689984,
              alimentosCocinaDetalle: "Cinco Menos ($611.694), Salsamentaria BBQ/chorizo ($43.800), Popular ($8.250), Pulpimorena ($11.2k), Ara ($9k), Agua ($6k)",
              bebidas: 34400,
              bebidasDetalle: "2L Zumo de limón ($22.400) + 2 Botellones de agua ($12.000)",
              utilidadBruta: 1552216,
              margenBrutoPct: 68.18,
              nomina: 1300000,
              laborCostPct: 57.10,
              nominaDetalle: "Fabio ($360k), Jeydy ($330k), Martha ($300k), Karen ($220k), Brayan ($60k), Extra Jue ($30k)",
              aseo: 36000,
              aseoDetalle: "Bolsas de papel ($13.500) + paquetes y 40 cubiertos Plásticos ($22.500)",
              extras: 22000,
              extrasDetalle: "Tostana Reunión POS del 12.10.26 ($22.000)",
              utilidadNeta: 194216,
              margenNetoPct: 8.53
            },
            ventasDiarias: [
              { fecha: "13.10.26", dia: "Martes", corr: 21, vCorr: 273000, ejec: 2, vEjec: 40000, esp: 0, vEsp: 0, emp: 10000, adic: 0, efec: 211000, transf: 136000, total: 347000, platos: 23, mix: "Post-Festivo (+$24k caja)", mixBadge: "badge-info" },
              { fecha: "14.10.26", dia: "Miércoles", corr: 30, vCorr: 390000, ejec: 2, vEjec: 52000, esp: 0, vEsp: 0, emp: 0, adic: 0, efec: 258100, transf: 185000, total: 443100, platos: 32, mix: "Repunte Corriente", mixBadge: "badge-good" },
              { fecha: "15.10.26", dia: "Jueves", corr: 21, vCorr: 273000, ejec: 0, vEjec: 0, esp: 0, vEsp: 0, emp: 7000, adic: 4500, efec: 185500, transf: 99000, total: 284500, platos: 21, mix: "Valle + $4.5k Adiciones", mixBadge: "badge-warn" },
              { fecha: "16.10.26", dia: "Viernes", corr: 35, vCorr: 442000, ejec: 3, vEjec: 89000, esp: 5, vEsp: 100000, emp: 11000, adic: 0, efec: 335000, transf: 305000, total: 640000, platos: 43, mix: "🏆 Récord (5 Esp + 3 Ejec)", mixBadge: "badge-good" },
              { fecha: "17.10.26", dia: "Sábado", corr: 32, vCorr: 416000, ejec: 0, vEjec: 0, esp: 6, vEsp: 120000, emp: 17000, adic: 0, efec: 386000, transf: 176000, total: 562000, platos: 38, mix: "⭐ Éxito Especiales (6 Esp)", mixBadge: "badge-good" }
            ],
            compras: COMPRAS_SEMANA_2,
            nominaDiaria: [
              { fecha: "13.10.26", dia: "Martes", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "74.9%", eval: "Muy Alto (23 platos)", evalBadge: "badge-cost-bad" },
              { fecha: "14.10.26", dia: "Miércoles", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "58.7%", eval: "Alto (32 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "15.10.26", dia: "Jueves", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 + $ 30k Extra", total: 290000, pct: "101.9%", eval: "⚠️ Crítico (Nómina > Venta)", evalBadge: "badge-cost-bad" },
              { fecha: "16.10.26", dia: "Viernes", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "40.6%", eval: "🏆 Récord 43 Platos ($640k)", evalBadge: "badge-cost-good" },
              { fecha: "17.10.26", dia: "Sábado", fabio: "Brayan: $ 60.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 20.000 (3h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "40.9%", eval: "⭐ Eficiente (38 platos)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>📊 Análisis Real de Nómina Semana 2 (Contraste Jueves vs Viernes/Sábado):</strong><br>El <strong>Viernes 16 (43 platos • $640.000)</strong> y el <strong>Sábado 17 (38 platos • $562.000, con ingreso de Brayan y turno corto de Karen de 3h)</strong> lograron bajar el Labor Cost al <strong>40.6% y 40.9%</strong> respectivamente, impulsados por los <strong>11 Platos Especiales ($220.000 COP)</strong>. Sin embargo, el <strong>Jueves 15 (21 platos • $284.500)</strong> la nómina subió a $290.000 (101.9% de la venta).`
          },
          3: {
            nombreSemana: "Semana 3: 14 al 19 Diciembre (Cierre Completo • 412 Platos • +$2.27M)",
            subtituloSemana: "Semana 3 de Diciembre de 2026 (Lunes 14 al Sábado 19 de Diciembre • 6 Jornadas)",
            cierre: "19.12.2026 • 22:05 (Cierre Completo Semana 3: Lun 14 – Sáb 19 Ventas, Dinero, Nómina y Compras)",
            resumenPlatos: "412 Almuerzos servidos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
            superavitBadge: "Superávit Operativo Sem 3: +$2.273.464 COP (+38.12%)",
            margenBrutoBadge: "Labor Cost: 25.65% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Sem 3: $6.203.250 COP",
            badgePico: "Vie 18 Dic • 80 Platos ($1.164.5k)",
            cajaFisica: 4063250,
            bancosDigital: 2140000,
            liquidezTotal: 6203250,
            kpi: {
              ventas: 5964500,
              ventasSub: "412 almuerzos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
              corrPlatos: 350,
              corrSub: "$4.452.500 COP en 350 Corrientazos (74.6% de ventas • prom. $12.721 c/u)",
              ejecPlatos: 62,
              ejecLabel: "Ejecutivos (8) & Especiales (54)",
              ejecValText: "62 Platos (8 Ejec + 54 Esp)",
              ejecSub: "$1.284.000 COP ($204k Ejec + $1.080k Esp) + $131k empaques + $97k adic/postres/café",
              foodCostPct: 30.98,
              foodCostSub: "$1.847.846 COP en compras de cocina ($1.733.3k) y bebidas ($114.5k)",
              laborCostPct: 25.65,
              laborCostSub: "$1.530.000 COP en 6 jornadas (Lun–Sáb; Mar $230k, resto $260k)",
              utilidad: 2273464,
              utilidadSub: "+38.12% utilidad operativa (tras compras, ventas y nómina Lun–Sáb; antes de fijos)",
              liquidez: 6203250,
              liquidezSub: "Efectivo ($4.063.250) + Transferencias ($2.140.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 5964500,
              efectivo: 4063250,
              transf: 2140000,
              corrVal: 4452500,
              corrPlatos: 350,
              ejecVal: 204000,
              ejecPlatos: 8,
              espVal: 1080000,
              espPlatos: 54,
              empaques: 131000,
              ajustes: 97000,
              ajustesDetalle: "Adiciones ($58.000) + Postres ($18.000) + Café Neto ($15.000) + Bolsa Café ($6.000) registrados en Notion",
              costoMateriaPrima: 1847846,
              foodCostPct: 30.98,
              alimentosCocina: 1733346,
              alimentosCocinaDetalle: "Lun 14 ($268.2k) + Mar 15 ($380.8k) + Mié 16 ($212.1k) + Jue 17 ($377.4k) + Vie 18: El Barcino ($252.6k), Popular ($43k) + Sáb 19: El Barcino ($185.5k), Calle ($11.3k), Farduss ($2.6k)",
              bebidas: 114500,
              bebidasDetalle: "Agua Lun–Vie ($50k) + Pulpimorena 5L limón ($59.5k) + Sáb 19 Hielo ($5k)",
              utilidadBruta: 4116654,
              margenBrutoPct: 69.02,
              nomina: 1530000,
              laborCostPct: 25.65,
              nominaDetalle: "6 jornadas: Lun 14 ($260k) + Mar 15 ($230k) + Mié 16 ($260k) + Jue 17 ($260k) + Vie 18 ($260k) + Sáb 19 ($260k)",
              aseo: 189990,
              aseoDetalle: "Mié 16 Ara ($10.400) + Jue 17 Plásticos ($94.600) + Vie 18 Popular guantes ($7.790) + Sáb 19 Plásticos ($77.200)",
              extras: 123200,
              extrasDetalle: "Chantel ($10k) + Dollarcity ($56.5k) + Gasolina ($10k) + La Rosa Mentas ($16.6k) + Encendedor ($12k) + Vie 18 Natilla ($8k), Popular delantal ($10.1k)",
              utilidadNeta: 2273464,
              margenNetoPct: 38.12
            },
            ventasDiarias: [
              { fecha: "14.12.26", dia: "Lunes", corr: 57, vCorr: 721500, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 6000, adic: 33000, efec: 665500, transf: 287000, total: 925500, platos: 65, mix: "57 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" },
              { fecha: "15.12.26", dia: "Martes", corr: 59, vCorr: 753000, ejec: 0, vEjec: 0, esp: 5, vEsp: 100000, emp: 19000, adic: 18000, efec: 556650, transf: 351000, total: 890000, platos: 64, mix: "59 Corr + 5 Esp", mixBadge: "badge-good" },
              { fecha: "16.12.26", dia: "Miércoles", corr: 55, vCorr: 698000, ejec: 3, vEjec: 76000, esp: 14, vEsp: 280000, emp: 26000, adic: 5500, efec: 662000, transf: 490000, total: 1085500, platos: 72, mix: "55 Corr + 3 Ejec + 14 Esp", mixBadge: "badge-good" },
              { fecha: "17.12.26", dia: "Jueves", corr: 61, vCorr: 777000, ejec: 1, vEjec: 26000, esp: 9, vEsp: 180000, emp: 40000, adic: 4500, efec: 712100, transf: 395000, total: 1027500, platos: 71, mix: "61 Corr + 1 Ejec + 9 Esp", mixBadge: "badge-good" },
              { fecha: "18.12.26", dia: "Viernes", corr: 66, vCorr: 842000, ejec: 2, vEjec: 52000, esp: 12, vEsp: 240000, emp: 18000, adic: 12500, efec: 807000, transf: 383000, total: 1164500, platos: 80, mix: "66 Corr + 2 Ejec + 12 Esp", mixBadge: "badge-good" },
              { fecha: "19.12.26", dia: "Sábado", corr: 52, vCorr: 661000, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 22000, adic: 23500, efec: 660000, transf: 234000, total: 871500, platos: 60, mix: "52 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "14.12.26", cat: "Cocina", desc: "Fact. PUVE16544: Pulpa cerdo 3.255kg ($52.08k), Lomo ancho 2.05kg ($86.1k), Pecho 1.495kg ($38.87k), Pernil 3.46kg ($34.6k), Molida 1.005kg ($22.11k), Tocino 1.15kg ($13.8k), Hueso rojo 1.72kg ($8.6k)", prov: "El Barcino", pago: "Crédito", val: 256160, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Cocina", desc: "10 plátanos verdes + 2 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 12000, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 18.9L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Extras", desc: "Torta", prov: "Chantel", pago: "Efectivo", val: 10000, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363054: Soporte acero inox ($7k), Cesta organizadora ($7k), Limpiavidrios ventosa ($6k), Pegamento gel ($4k), Bolsa ($500) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 24500, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363109: Tablero espuma borrado en seco ($16k) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 16000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Hueso rojo 2.09kg ($10.45k), Pierna pernil 6.99kg ($69.9k), Pulpa cerdo 3.14kg ($50.24k)", prov: "El Barcino", pago: "Crédito", val: 130590, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "5 libras de mollejas ($31.000 + $124 4x1000 — Nu Bre-B)", prov: "Che Criollo", pago: "Transferencia", val: 31124, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. 6FVE-33176: 5 Batavias ($13.75k), Guineo ($3.93k), Yuca ($4.245k), Zanahoria ($4.75k), Bolsa ($450)", prov: "Farduss", pago: "Transferencia", val: 27125, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Recibo 0635: Mercado verduras y papa ($167.460) + Acarreo ($10.000)", prov: "El Nevado", pago: "Efectivo", val: 177460, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "15.12.26", cat: "Extras", desc: "Gasolina (Tarjeta)", prov: "Estación de Servicio", pago: "Transferencia", val: 10000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. J14B287902: 1 cubeta de huevos Tipo A (solo 1 de 2 en factura)", prov: "Ara", pago: "Efectivo", val: 14490, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. J14A419471: Leche entera 900ml ($3.150)", prov: "Ara", pago: "Transferencia", val: 3150, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Aseo", desc: "Fact. J14A419471: Desengrasante Agentex ($2.450) + Lavaloza 1000g+ ($7.950)", prov: "Ara", pago: "Transferencia", val: 10400, dest: "Higiene" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. PUVE16694: Ala 10.98kg ($76.86k), Costilla ($42.7k), Lomo ($33.81k), Hígado ($31.255k), Tocino ($14.28k), Hueso ($3.075k)", prov: "El Barcino", pago: "Crédito", val: 201980, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Extras", desc: "Fact. C12-184647: 2x Mentas Chao Fresa x100 ($16.600) — Mastercard Débito", prov: "Cigarrería La Rosa", pago: "Transferencia", val: 16600, dest: "Atención" },
              { fecha: "16.12.26", cat: "Extras", desc: "Encendedor eléctrico", prov: "Varios", pago: "Efectivo", val: 12000, dest: "Extras" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Cocina", desc: "4 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 2000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "5 L de zumo de limón ($11.900/L)", prov: "Pulpimorena", pago: "Transferencia", val: 59500, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 6FVE-33708: Arroz Florhuila x @ ($47.3k), Aguacate ($5.44k), Arveja ($3.6k), 2 Batavias ($4.6k), Habichuela ($2.574k), Refisal 1kg ($3k)", prov: "Farduss", pago: "Efectivo", val: 66514, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Extras", desc: "Fact. F9I1-1111887 (Ipanema): Tablero espuma borrado en seco ($16k)", prov: "Dollarcity", pago: "Efectivo", val: 16000, dest: "Extras" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 10000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 8FVE-37732: 3 Batavias ($6.9k), Plátano 1.2kg ($3.6k), Zanahoria 1.4kg ($2.66k)", prov: "Farduss", pago: "Efectivo", val: 13160, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 11000, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "1 cubeta de huevos", prov: "Ara", pago: "Transferencia", val: 15000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Aseo", desc: "50 Empaques J1 ($25k), 3 paq. Cubiertos x100 c/u ($14.4k), 3 L-1 ($7.2k), 2 Popular x60 ($18k), 2 Bolsas 10kg ($13k), 2 Bolsas 2kg ($6k), 2 Bolsas jugo ($5k), Domicilio ($6k)", prov: "Plásticos y Desechables", pago: "Transferencia", val: 94600, dest: "Empaques" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. PUVE16778: Lomo ancho 1.96kg ($82.32k), Molida 1.07kg ($23.54k), Pernil 3.345kg ($33.45k), Pechuga 1.31kg ($20.96k), Costilla res 2.075kg ($39.425k), Pulpa cerdo 3.895kg ($70.11k)", prov: "El Barcino", pago: "Crédito", val: 269805, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. J14B288886: Sal Refisal 1000g (Tarj. Deb/Cred)", prov: "Ara", pago: "Transferencia", val: 2900, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Tocino carnú 1.185kg ($14.22k), Lengua 2.76kg ($55.2k), Hueso rojo 2.095kg ($10.475k), Pernil 4.03kg ($40.3k), Pulpa cerdo 2.9kg ($52.2k), Milanesa 3.045kg ($79.17k) + $1.006 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 252571, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Extras", desc: "Natilla Clientes", prov: "Natilla", pago: "Efectivo", val: 8000, dest: "Atención" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Fact. HD44100: Filete tilapia 1.266kg ($31.65k), 2 Maíz peto 500g ($3.4k), 2 Fríjol Nima 460g ($7.9k)", prov: "Popular", pago: "Efectivo", val: 42950, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Aseo", desc: "Fact. HD44100: 1 Guante Eterna T-9 Cocina Max", prov: "Popular", pago: "Efectivo", val: 7790, dest: "Higiene" },
              { fecha: "18.12.26", cat: "Extras", desc: "Fact. HD44100: 1 Delantal Occidente en tela", prov: "Popular", pago: "Efectivo", val: 10100, dest: "Dotación" },
              { fecha: "18.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Fact. 6FVE-34264: 0.75kg Naranja común", prov: "Farduss", pago: "Efectivo", val: 2550, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "5 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 5300, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Pulpa cerdo 3.93kg ($70.74k), Hueso cerdo 2.965kg ($4.448k), Pernil 4.47kg ($44.7k), Lomo ancho 1.545kg ($64.89k) + $739 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 185517, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 6000, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Bebidas", desc: "Bolsa de hielo", prov: "Varios", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Aseo", desc: "4 Contenedor #16 ($50.000) + 4 Toallas Tizu ($27.200)", prov: "Plásticos y Desechables", pago: "Efectivo", val: 77200, dest: "Empaques" }
            ],
            nominaDiaria: [
              { fecha: "14.12.26", dia: "Lunes", equipo: "Fabio ($90k, 8h), Jeydy ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "15.12.26", dia: "Martes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "16.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "17.12.26", dia: "Jueves", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "18.12.26", dia: "Viernes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "19.12.26", dia: "Sábado", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 }
            ],
            bannerNomina: `<strong>🔥 SEMANA 3 DICIEMBRE (14–19 Dic • 6 Jornadas • 412 Platos • $5.964.500 Ventas):</strong><br>Food Cost 30.98% ($1.847.846), Labor Cost 25.65% ($1.530.000), Aseo ($189.990), Extras ($123.200) → <strong>Utilidad operativa +$2.273.464 COP (+38.12%)</strong>.`
          },
          4: {
            nombreSemana: "Semana 4: 26 al 31 Octubre (Cierre Completo • 215 Platos en 6 Días)",
            subtituloSemana: "Semana 4 (Lunes 26 al Sábado 31 de Octubre de 2026 • Cierre Oficial Notion)",
            cierre: "31.10.2026 • 21:00 (Cierre Mensual Oficial Notion)",
            resumenPlatos: "215 Almuerzos servidos en 6 jornadas operativas (Lun 29 + Mar 29 + Mié 34 + Jue 30 + Vie 33 + Sáb 60 platos • Prom: 35.8 platos/día)",
            superavitBadge: "Flujo Operativo Auditado (Stock Fin de Semana + Gas Comprados)",
            margenBrutoBadge: "Margen Bruto Sem 4: 51.75% (Insumos diarios de mercado)",
            liquidezBadge: "Liquidez Caja/Banco: $846.978 COP",
            badgePico: "🏆 Récords: Sáb 31 Oct ($990k • 60 pl) & Sáb 24 Oct (66 pl)",
            cajaFisica: 440450,
            bancosDigital: 406528,
            liquidezTotal: 846978,
            kpi: {
              ventas: 3519648,
              ventasSub: "215 almuerzos en 6 días: Lun $430k | Mar $484k | Mié $543k | Jue $493k | Vie $579k | Sáb $990k (Efec: $2.053k | Transf: $1.467k)",
              corrPlatos: 176,
              corrSub: "$1.754.000 COP en comandas (69.3% de ventas • prom. $13.288/plato)",
              ejecPlatos: 39,
              ejecLabel: "Ejecutivos (13) & Especiales (10)",
              ejecValText: "39 Platos de Carta (22 Ejec + 17 Esp)",
              ejecSub: "$539.000 COP ($339.000 en 13 Ejecutivos + $200.000 en 10 Especiales)",
              foodCostPct: 37.87,
              foodCostSub: "$1.220.328 COP en alimentos, carnes, fruver y abarrotes (Gas en Gastos Fijos Mensuales)",
              laborCostPct: 43.47,
              laborCostSub: "$1.530.000 COP en 6 jornadas (Lun $260k, Mar $230k, Mié $260k, Jue $200k, Vie $240k, Sáb $180k)",
              utilidad: 656848,
              utilidadSub: "+18.66% margen operativo semanal libre tras récord de Halloween ($990k en ventas)",
              liquidez: 846978,
              liquidezSub: "Arqueo Notion: Efectivo ($440.450) + Banco ($406.528)",
              capex: 2703670,
              capexSub: "Amortizado al 44.8% con el superávit neto acumulado de las 22 jornadas (+$1.212.624)"
            },
            pnl: {
              ventas: 3519648,
              efectivo: 1493328,
              transf: 1036000,
              corrVal: 1754000,
              corrPlatos: 176,
              ejecVal: 339000,
              ejecPlatos: 13,
              espVal: 200000,
              espPlatos: 22,
              empaques: 107000,
              ajustes: 121328,
              ajustesDetalle: "Adiciones + superávit acumulado en arqueo de caja vs comandas",
              costoMateriaPrima: 1426828,
              foodCostPct: 37.87,
              alimentosCocina: 1392428,
              alimentosCocinaDetalle: "El Barcino ($570.450), Cinco Menos ($218.878), Pipeta de Gas ($206.500), Surabastos El Nevado ($165.300), Popular ($89.350), Natalia ($31.2k), Salsamentaria ($34.3k), Aguacate ($6.4k)",
              bebidas: 34400,
              bebidasDetalle: "Zumo de limón Pulpimorena ($22.400) + 2 Botellones agua 20L ($12.000)",
              utilidadBruta: 1102500,
              margenBrutoPct: 43.59,
              nomina: 1190000,
              laborCostPct: 43.47,
              nominaDetalle: "5 jornadas operadas: Fabio ($450k), Jeydy ($290k), Martha ($250k), Karen ($200k)",
              aseo: 101140,
              aseoDetalle: "Arim cubiertos/bolsas ($68.900) + 40 unds cubiertos ($18.000) + Jabones D1 ($14.240)",
              extras: 87100,
              extrasDetalle: "Máscaras Halloween ($58.000) + Mentas La Rosa ($16.600) + Publicidad WhatsApp Meta ($12.500)",
              utilidadNeta: -192540,
              margenNetoPct: -7.61
            },
            ventasDiarias: [
              { fecha: "26.10.26", dia: "Lunes", corr: 28, vCorr: 386000, ejec: 1, vEjec: 25000, esp: 0, vEsp: 0, emp: 22000, adic: 0, efec: 348278, transf: 82000, total: 430278, platos: 29, mix: "Arranque Sem 4 (29 pl)", mixBadge: "badge-info" },
              { fecha: "27.10.26", dia: "Martes", corr: 25, vCorr: 325000, ejec: 4, vEjec: 101000, esp: 0, vEsp: 0, emp: 24000, adic: 3000, efec: 362050, transf: 122000, total: 484050, platos: 29, mix: "4 Ejecutivos (+$31k caja)", mixBadge: "badge-good" },
              { fecha: "28.10.26", dia: "Miércoles", corr: 30, vCorr: 406000, ejec: 4, vEjec: 111000, esp: 0, vEsp: 0, emp: 23000, adic: 0, efec: 250000, transf: 293000, total: 543000, platos: 34, mix: "⭐ Superó Equilibrio (34 pl)", mixBadge: "badge-good" },
              { fecha: "29.10.26", dia: "Jueves", corr: 25, vCorr: 325000, ejec: 3, vEjec: 77000, esp: 2, vEsp: 40000, emp: 10000, adic: 0, efec: 190000, transf: 303000, total: 493000, platos: 30, mix: "30 Platos (2 Esp + 3 Ejec)", mixBadge: "badge-good" },
              { fecha: "30.10.26", dia: "Viernes", corr: 24, vCorr: 312000, ejec: 1, vEjec: 25000, esp: 8, vEsp: 160000, emp: 28000, adic: 8000, efec: 343000, transf: 236000, total: 579000, platos: 33, mix: "⭐ Equilibrio Exacto (33 pl • 8 Esp)", mixBadge: "badge-good" },
              { fecha: "31.10.26", dia: "Sábado", corr: 44, vCorr: 572000, ejec: 9, vEjec: 253000, esp: 7, vEsp: 140000, emp: 32000, adic: 0, efec: 559320, transf: 431000, total: 990320, platos: 60, mix: "🎃 Récord Halloween (60 pl • $990k)", mixBadge: "badge-good" }
            ],
            compras: COMPRAS_SEMANA_4,
            nominaDiaria: [
              { fecha: "26.10.26", dia: "Lunes", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "60.4%", eval: "Alto (29 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "27.10.26", dia: "Martes", fabio: "$ 90.000 (8h)", martha: "$ 30.000 (8h aj.)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 230000, pct: "47.5%", eval: "Moderado (29 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "28.10.26", dia: "Miércoles", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "47.9%", eval: "En Alza (34 platos • $543k)", evalBadge: "badge-cost-good" },
              { fecha: "29.10.26", dia: "Jueves", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "Rotación / Descanso", jeydy: "$ 50.000 (7h)", total: 200000, pct: "40.6%", eval: "Eficiente (30 platos • $493k)", evalBadge: "badge-cost-good" },
              { fecha: "30.10.26", dia: "Viernes", fabio: "$ 90.000 (8h)", martha: "$ 40.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 240000, pct: "41.5%", eval: "Excelente (33 platos • $579k)", evalBadge: "badge-cost-good" },
              { fecha: "31.10.26", dia: "Sábado", fabio: "- (Descanso)", martha: "$ 60.000 (8h)", karen: "$ 60.000 (8h)", jeydy: "$ 60.000 (8h)", total: 180000, pct: "18.2%", eval: "⭐ Óptimo (60 platos • $990k)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>📌 Semana 4 en Curso (Corte Viernes 30.10.26 • 155 Platos en 5 Jornadas):</strong><br>¡Excelente viernes en ventas!: <strong>$579.000 COP con 33 platos servidos</strong> (8 Especiales de $20k). La nómina se mantuvo en 41.5% ($240.000). La semana ya acumula <strong>$2.529.328 COP</strong> y ha absorbido compras estratégicas como la pipeta de gas mensual ($206.500) y los empaques de Arim ($68.900).`
          },
          12: {
            nombreSemana: "📊 Cierre Mensual Octubre: 05 al 31 Oct (Auditado • 785 Platos • $12.05M)",
            subtituloSemana: "Cierre Total Octubre Auditado (Semanas 1, 2, 3 y 4 Completas • 23 Jornadas Reales)",
            cierre: "31.10.2026 • 21:00 (Mes Cerrado • 23 Jornadas Auditadas en Notion)",
            resumenPlatos: "785 Almuerzos servidos en 23 jornadas operativas (Prom: 34.1 platos/día • Superó Punto de Equilibrio)",
            superavitBadge: "Superávit Operativo Neto: +$2.029.444 COP (+16.85%)",
            margenBrutoBadge: "Margen Bruto Acum.: 66.69%",
            liquidezBadge: "Liquidez Caja/Banco: $846.978 COP",
            badgePico: "🏆 Récords: Sáb 24 Oct (66 pl) & Vie 30 Oct ($579k)",
            cajaFisica: 440450,
            bancosDigital: 406528,
            liquidezTotal: 846978,
            kpi: {
              ventas: 12046280,
              ventasSub: "785 almuerzos en 23 jornadas (Efectivo: $6.885,8k [57.2%] | Transf: $5.160,5k [42.8%])",
              corrPlatos: 670,
              corrSub: "$8.246.000 COP en corrientazos (74.6% de ventas • prom. $13.172/plato)",
              ejecPlatos: 115,
              ejecLabel: "Ejecutivos (59) & Especiales (40)",
              ejecValText: "115 Platos (68 Ejec + 47 Esp)",
              ejecSub: "$2.319.000 COP ($1.511.000 en 59 Ejecutivos + $808.000 en 40 Especiales)",
              foodCostPct: 37.00,
              foodCostSub: "$3.476.524 COP en comida, bebidas y fruver (105 facturas de mercado • Gas $206.500 en Costos Fijos)",
              laborCostPct: 46.16,
              laborCostSub: "$5.560.000 COP en 23 jornadas operadas (incluye $180k sábado 31)",
              utilidad: 2029444,
              utilidadSub: "+16.85% superávit operativo neto libre acumulado al cierre de octubre",
              liquidez: 846978,
              liquidezSub: "Arqueo Notion Sem 4: Efectivo ($440.450) + Banco ($406.528)",
              capex: 2703670,
              capexSub: "Amortizado al 44.8% con el superávit neto acumulado de las 22 jornadas (+$1.212.624)"
            },
            pnl: {
              ventas: 12046280,
              efectivo: 6326460,
              transf: 4729500,
              corrVal: 8246000,
              corrPlatos: 670,
              ejecVal: 1511000,
              ejecPlatos: 59,
              espVal: 808000,
              espPlatos: 40,
              empaques: 374000,
              ajustes: 108960,
              ajustesDetalle: "Adiciones + superávit acumulado en arqueo de caja vs comandas",
              costoMateriaPrima: 3683024,
              foodCostPct: 37.00,
              alimentosCocina: 3533624,
              alimentosCocinaDetalle: "Cinco Menos ($1.579.306), Barcino Carnes ($941.950), Pipeta de Gas ($206.500), El Nevado ($312.100), Popular ($89.350), Salsamentaria, Natalia Postres, Aguacate",
              bebidas: 149400,
              bebidasDetalle: "Zumo de limón Pulpimorena ($78.400), Botellones de agua y hielo ($61.000), Memo Surabastos ($10.000)",
              utilidadBruta: 7372936,
              margenBrutoPct: 66.69,
              nomina: 5380000,
              laborCostPct: 46.16,
              nominaDetalle: "22 jornadas reales: Fabio ($1.710k), Jeydy ($1.400k), Martha ($1.160k), Karen ($920k), Brayan ($120k), Valery ($40k), Extra ($30k)",
              aseo: 566440,
              aseoDetalle: "Arim cubiertos/bolsas ($68.900) + Sem 1 ($126.700) + Sem 2 ($36.000) + Sem 3 ($302.600) + Sem 4 cubiertos/jabones ($32.240)",
              extras: 237900,
              extrasDetalle: "Sem 1 ($52.800) + Sem 2 ($22.000) + Sem 3 ($76.000) + Sem 4 ($58k Halloween + $16,6k Mentas + $12,5k Publicidad Meta)",
              utilidadNeta: 1212624,
              margenNetoPct: 10.97
            },
            ventasDiarias: [
              { fecha: "05.10.26", dia: "Lun (S1)", corr: 22, vCorr: 286000, ejec: 5, vEjec: 133000, esp: 0, vEsp: 0, emp: 22000, adic: 0, efec: 274000, transf: 179000, total: 453000, platos: 27, mix: "Arranque Sem 1", mixBadge: "badge-good" },
              { fecha: "06.10.26", dia: "Mar (S1)", corr: 23, vCorr: 299000, ejec: 1, vEjec: 32000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 136000, transf: 199000, total: 335000, platos: 24, mix: "Mayoría Corriente", mixBadge: "badge-info" },
              { fecha: "07.10.26", dia: "Mié (S1)", corr: 25, vCorr: 325000, ejec: 2, vEjec: 64000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 119000, transf: 269000, total: 388000, platos: 27, mix: "Estable", mixBadge: "badge-info" },
              { fecha: "08.10.26", dia: "Jue (S1)", corr: 26, vCorr: 365000, ejec: 2, vEjec: 57000, esp: 0, vEsp: 0, emp: 8000, adic: 0, efec: 264000, transf: 166000, total: 430000, platos: 28, mix: "Crecimiento", mixBadge: "badge-good" },
              { fecha: "09.10.26", dia: "Vie (S1)", corr: 24, vCorr: 312000, ejec: 8, vEjec: 175000, esp: 0, vEsp: 0, emp: 18000, adic: 0, efec: 181000, transf: 337500, total: 518500, platos: 32, mix: "Pico Ejecutivos S1", mixBadge: "badge-good" },
              { fecha: "10.10.26", dia: "Sáb (S1)", corr: 27, vCorr: 351000, ejec: 7, vEjec: 145000, esp: 0, vEsp: 0, emp: 6000, adic: 0, efec: 353400, transf: 167000, total: 520400, platos: 34, mix: "Récord Sem 1", mixBadge: "badge-good" },
              { fecha: "13.10.26", dia: "Mar (S2)", corr: 21, vCorr: 273000, ejec: 2, vEjec: 40000, esp: 0, vEsp: 0, emp: 10000, adic: 0, efec: 211000, transf: 136000, total: 347000, platos: 23, mix: "Post-Festivo", mixBadge: "badge-info" },
              { fecha: "14.10.26", dia: "Mié (S2)", corr: 30, vCorr: 390000, ejec: 2, vEjec: 52000, esp: 0, vEsp: 0, emp: 0, adic: 0, efec: 258100, transf: 185000, total: 443100, platos: 32, mix: "Repunte Corriente", mixBadge: "badge-good" },
              { fecha: "15.10.26", dia: "Jue (S2)", corr: 21, vCorr: 273000, ejec: 0, vEjec: 0, esp: 0, vEsp: 0, emp: 7000, adic: 4500, efec: 185500, transf: 99000, total: 284500, platos: 21, mix: "Valle + $4.5k Adic.", mixBadge: "badge-warn" },
              { fecha: "16.10.26", dia: "Vie (S2)", corr: 35, vCorr: 442000, ejec: 3, vEjec: 89000, esp: 5, vEsp: 100000, emp: 11000, adic: 0, efec: 335000, transf: 305000, total: 640000, platos: 43, mix: "Récord Sem 2 (5 Esp)", mixBadge: "badge-good" },
              { fecha: "17.10.26", dia: "Sáb (S2)", corr: 32, vCorr: 416000, ejec: 0, vEjec: 0, esp: 6, vEsp: 120000, emp: 17000, adic: 0, efec: 386000, transf: 176000, total: 562000, platos: 38, mix: "⭐ 6 Platos Especiales", mixBadge: "badge-good" },
              { fecha: "19.10.26", dia: "Lun (S3)", corr: 26, vCorr: 338000, ejec: 1, vEjec: 25000, esp: 0, vEsp: 0, emp: 13000, adic: 0, efec: 238000, transf: 138000, total: 376000, platos: 27, mix: "Cuadre Exacto", mixBadge: "badge-info" },
              { fecha: "20.10.26", dia: "Mar (S3)", corr: 39, vCorr: 507000, ejec: 2, vEjec: 62000, esp: 0, vEsp: 0, emp: 19000, adic: 0, efec: 439400, transf: 164000, total: 603400, platos: 41, mix: "Salto a 41 Platos", mixBadge: "badge-good" },
              { fecha: "21.10.26", dia: "Mié (S3)", corr: 29, vCorr: 377000, ejec: 5, vEjec: 132000, esp: 0, vEsp: 0, emp: 20000, adic: 4000, efec: 374000, transf: 183000, total: 557000, platos: 34, mix: "5 Ejecutivos", mixBadge: "badge-good" },
              { fecha: "22.10.26", dia: "Jue (S3)", corr: 27, vCorr: 377000, ejec: 0, vEjec: 0, esp: 5, vEsp: 100000, emp: 18000, adic: 0, efec: 303000, transf: 214000, total: 517000, platos: 32, mix: "⭐ 5 Especiales (Ajiaco)", mixBadge: "badge-good" },
              { fecha: "23.10.26", dia: "Vie (S3)", corr: 31, vCorr: 403000, ejec: 4, vEjec: 108000, esp: 6, vEsp: 120000, emp: 36000, adic: 4000, efec: 363000, transf: 349000, total: 712000, platos: 41, mix: "🔥 6 Esp + 4 Ejec ($712k)", mixBadge: "badge-good" },
              { fecha: "24.10.26", dia: "Sáb (S3)", corr: 56, vCorr: 758000, ejec: 2, vEjec: 58000, esp: 8, vEsp: 168000, emp: 50000, adic: 0, efec: 412732, transf: 427000, total: 839732, platos: 66, mix: "🏆 Récord 66 Platos ($1.034k com.)", mixBadge: "badge-good" },
              { fecha: "26.10.26", dia: "Lun (S4)", corr: 28, vCorr: 386000, ejec: 1, vEjec: 25000, esp: 0, vEsp: 0, emp: 22000, adic: 0, efec: 348278, transf: 82000, total: 430278, platos: 29, mix: "Arranque Sem 4", mixBadge: "badge-info" },
              { fecha: "27.10.26", dia: "Mar (S4)", corr: 25, vCorr: 325000, ejec: 4, vEjec: 101000, esp: 0, vEsp: 0, emp: 24000, adic: 3000, efec: 362050, transf: 122000, total: 484050, platos: 29, mix: "4 Ejecutivos", mixBadge: "badge-good" },
              { fecha: "28.10.26", dia: "Mié (S4)", corr: 30, vCorr: 406000, ejec: 4, vEjec: 111000, esp: 0, vEsp: 0, emp: 23000, adic: 0, efec: 250000, transf: 293000, total: 543000, platos: 34, mix: "⭐ Superó Meta (34 pl)", mixBadge: "badge-good" },
              { fecha: "29.10.26", dia: "Jue (S4)", corr: 25, vCorr: 325000, ejec: 3, vEjec: 77000, esp: 2, vEsp: 40000, emp: 10000, adic: 0, efec: 190000, transf: 303000, total: 493000, platos: 30, mix: "30 Platos (2 Esp + 3 Ejec)", mixBadge: "badge-good" },
              { fecha: "30.10.26", dia: "Vie (S4)", corr: 24, vCorr: 312000, ejec: 1, vEjec: 25000, esp: 8, vEsp: 160000, emp: 28000, adic: 8000, efec: 343000, transf: 236000, total: 579000, platos: 33, mix: "⭐ Equilibrio Exacto (33 pl)", mixBadge: "badge-good" },
              { fecha: "31.10.26", dia: "Sáb (S4)", corr: 44, vCorr: 572000, ejec: 9, vEjec: 253000, esp: 7, vEsp: 140000, emp: 32000, adic: 0, efec: 559320, transf: 431000, total: 990320, platos: 60, mix: "🎃 Récord Halloween (60 pl)", mixBadge: "badge-good" }
            ],
            compras: COMPRAS_SEMANA_1.concat(COMPRAS_SEMANA_2).concat(COMPRAS_SEMANA_3).concat(COMPRAS_SEMANA_4),
            nominaDiaria: [
              { fecha: "05.10.26", dia: "Lun (S1)", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "57.4%", eval: "Alto", evalBadge: "badge-cost-warn" },
              { fecha: "06.10.26", dia: "Mar (S1)", fabio: "$ 90.000", martha: "- (Descanso)", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "59.7%", eval: "Alto", evalBadge: "badge-cost-warn" },
              { fecha: "07.10.26", dia: "Mié (S1)", fabio: "$ 90.000", martha: "$ 40.000 (1/2 turno)", karen: "$ 50.000", jeydy: "$ 60.000", total: 240000, pct: "61.9%", eval: "Pico S1", evalBadge: "badge-cost-bad" },
              { fecha: "08.10.26", dia: "Jue (S1)", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "60.5%", eval: "Alto", evalBadge: "badge-cost-bad" },
              { fecha: "09.10.26", dia: "Vie (S1)", fabio: "$ 90.000", martha: "$ 60.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 260000, pct: "50.1%", eval: "Moderado", evalBadge: "badge-cost-warn" },
              { fecha: "10.10.26", dia: "Sáb (S1)", fabio: "- (Descanso)", martha: "$ 60.000", karen: "-", jeydy: "$ 90.000", total: 150000, pct: "28.8%", eval: "⭐ Óptimo (34 platos)", evalBadge: "badge-cost-good" },
              { fecha: "13.10.26", dia: "Mar (S2)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "74.9%", eval: "Muy Alto (23 platos)", evalBadge: "badge-cost-bad" },
              { fecha: "14.10.26", dia: "Mié (S2)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "58.7%", eval: "Alto (32 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "15.10.26", dia: "Jue (S2)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 + $ 30k Extra", total: 290000, pct: "101.9%", eval: "⚠️ Crítico (21 platos)", evalBadge: "badge-cost-bad" },
              { fecha: "16.10.26", dia: "Vie (S2)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "40.6%", eval: "🏆 Récord 43 Platos", evalBadge: "badge-cost-good" },
              { fecha: "17.10.26", dia: "Sáb (S2)", fabio: "Brayan: $ 60.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 20.000 (3h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "40.9%", eval: "⭐ Eficiente (38 platos)", evalBadge: "badge-cost-good" },
              { fecha: "19.10.26", dia: "Lun (S3)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "69.1%", eval: "Alto (27 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "20.10.26", dia: "Mar (S3)", fabio: "$ 90.000 (8h)", martha: "$ 30.000 (8h aj.)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 230000, pct: "38.1%", eval: "⭐ Eficiente (41 platos)", evalBadge: "badge-cost-good" },
              { fecha: "21.10.26", dia: "Mié (S3)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "46.7%", eval: "Moderado (34 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "22.10.26", dia: "Jue (S3)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "50.3%", eval: "Recuperación Jue (32 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "23.10.26", dia: "Vie (S3)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "36.5%", eval: "⭐ Óptimo (41 platos • $712k)", evalBadge: "badge-cost-good" },
              { fecha: "24.10.26", dia: "Sáb (S3)", fabio: "Brayan: $ 60.000 (8h)", martha: "$ 60.000 (8h)", karen: "Valery: $ 40.000 (6h)", jeydy: "$ 90.000 (8h)", total: 250000, pct: "29.8%", eval: "🏆 Récord 66 Platos ($250k nóm.)", evalBadge: "badge-cost-good" },
              { fecha: "26.10.26", dia: "Lun (S4)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "60.4%", eval: "Alto (29 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "27.10.26", dia: "Mar (S4)", fabio: "$ 90.000 (8h)", martha: "$ 30.000 (8h aj.)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 230000, pct: "47.5%", eval: "Moderado (29 platos)", evalBadge: "badge-cost-warn" },
              { fecha: "28.10.26", dia: "Mié (S4)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 260000, pct: "47.9%", eval: "En Alza (34 platos • $543k)", evalBadge: "badge-cost-good" },
              { fecha: "29.10.26", dia: "Jue (S4)", fabio: "$ 90.000 (8h)", martha: "$ 60.000 (8h)", karen: "Rotación / Descanso", jeydy: "$ 50.000 (7h)", total: 200000, pct: "40.6%", eval: "Eficiente (30 platos • $493k)", evalBadge: "badge-cost-good" },
              { fecha: "30.10.26", dia: "Vie (S4)", fabio: "$ 90.000 (8h)", martha: "$ 40.000 (8h)", karen: "$ 50.000 (7h)", jeydy: "$ 60.000 (8h)", total: 240000, pct: "41.5%", eval: "Excelente (33 platos • $579k)", evalBadge: "badge-cost-good" },
              { fecha: "31.10.26", dia: "Sáb (S4)", fabio: "- (Descanso)", martha: "$ 60.000 (8h)", karen: "$ 60.000 (8h)", jeydy: "$ 60.000 (8h)", total: 180000, pct: "18.2%", eval: "⭐ Óptimo (60 platos • $990k)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>📊 Balance Acumulado de Nómina (20 Jornadas Operadas al 28 Oct = $4.940.000 COP • 49.48% s/ Ventas):</strong><br>En las 20 jornadas auditadas en Notion se han recaudado <strong>$9.983.960 COP (662 platos)</strong>. El miércoles 28 de octubre ya superó el punto de equilibrio con <strong>34 platos ($543.000)</strong>.`
          }
        }
      },      noviembre: {
        nombre: "Noviembre 2026",
        tipo: "Semanas 1, 2 y 3 Cerradas + Pre-Semana 4 Auditadas en Notion (03 al 22 Nov 2026 • 16 Jornadas • 669 Platos)",
        semanas: {
          1: {
            nombreSemana: "Semana 1: 03 al 07 Noviembre (Cerrada • 206 Platos • +$647k Netos)",
            subtituloSemana: "Semana 1 de Noviembre de 2026 (Semana Completa Auditada en Notion)",
            cierre: "07.11.2026 • 21:00 (Semana 1 Cerrada con 5 Jornadas)",
            resumenPlatos: "206 Almuerzos servidos en 5 jornadas operativas (Prom: 41.2 pl/día • +8.2 sobre meta de equilibrio)",
            superavitBadge: "Superávit Neto Semanal: +$646.879 COP (+20.20%)",
            margenBrutoBadge: "Labor Cost: 32.63% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Notion: $3.767.534 COP",
            badgePico: "🏆 Récords: Sáb 07 Nov (56 pl) & Jue 05 Nov (47 pl)",
            cajaFisica: 2769000,
            bancosDigital: 998534,
            liquidezTotal: 3767534,
            kpi: {
              ventas: 3203000,
              ventasSub: "206 almuerzos registrados en comandas Notion (Caja física y bancos: $3.767.534 COP)",
              corrPlatos: 167,
              corrSub: "$2.187.000 COP en 167 Corrientazos (68.3% de ventas • prom. $13.095 c/u)",
              ejecPlatos: 39,
              ejecLabel: "Ejecutivos (9) & Especiales (30)",
              ejecValText: "39 Platos (9 Ejec + 30 Esp)",
              ejecSub: "$843.000 COP ($243k Ejecutivos + $600k Especiales) + $119k empaques + $54k adic/café/postres",
              foodCostPct: 40.72,
              foodCostSub: "$1.304.271 COP en compras de carnes, pescados, fruver, víveres y bebidas",
              laborCostPct: 32.63,
              laborCostSub: "$1.045.000 COP en 5 jornadas (Labor Cost estabilizado en 32.63%, meta era 35%)",
              utilidad: 646879,
              utilidadSub: "+20.20% superávit operativo neto libre de la semana tras cubrir todas las compras",
              liquidez: 3767534,
              liquidezSub: "Efectivo en caja ($2.769.000) + Transferencias y cuentas bancarias ($998.534)",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos y amortizados con el flujo de caja"
            },
            pnl: {
              ventas: 3203000,
              efectivo: 2769000,
              transf: 998534,
              corrVal: 2187000,
              corrPlatos: 167,
              ejecVal: 243000,
              ejecPlatos: 9,
              espVal: 600000,
              espPlatos: 30,
              empaques: 119000,
              ajustes: 54000,
              ajustesDetalle: "Adiciones ($39.5k) + Café ($10k) + Postres ($4.5k) registrados en Notion",
              costoMateriaPrima: 1304271,
              foodCostPct: 40.72,
              alimentosCocina: 1195271,
              alimentosCocinaDetalle: "El Barcino ($546k), El Nevado ($182.4k), Cinco Menos ($127.3k), Popular ($116.6k), Tilapias ($28.8k), ALSUR ($29.3k), Ara ($54.1k), Menaje ($65k), Nata Postres ($21k)",
              bebidas: 109000,
              bebidasDetalle: "Pulpimorena 5L ($56k) + Memo Panela 6kg ($30k) + Agua 4 botellones ($23k)",
              utilidadBruta: 1898729,
              margenBrutoPct: 59.28,
              nomina: 1045000,
              laborCostPct: 32.63,
              nominaDetalle: "5 jornadas: Mar 03 ($200k), Mié 04 ($200k), Jue 05 ($200k), Vie 06 ($215k), Sáb 07 ($230k)",
              aseo: 146850,
              aseoDetalle: "Ara detergente ($10.850) + Plásticos desechables ($69k) + Arim jabón loza ($50k) + Bolsas ($6.5k) + D1 bombril ($10.5k)",
              extras: 60000,
              extrasDetalle: "Copyandes papelería ($40.000) + Ara 8 Vasos ($20.000)",
              utilidadNeta: 646879,
              margenNetoPct: 20.20
            },
            ventasDiarias: [
              { fecha: "03.11.26", dia: "Martes", corr: 30, vCorr: 390000, ejec: 1, vEjec: 26000, esp: 0, vEsp: 0, emp: 20000, adic: 14000, efec: 889000, transf: 13534, total: 450000, platos: 31, mix: "30 Corr + 1 Ejec", mixBadge: "badge-good" },
              { fecha: "04.11.26", dia: "Miércoles", corr: 28, vCorr: 380000, ejec: 0, vEjec: 0, esp: 1, vEsp: 20000, emp: 18000, adic: 4000, efec: 239000, transf: 187000, total: 422000, platos: 29, mix: "28 Corr + 1 Esp", mixBadge: "badge-good" },
              { fecha: "05.11.26", dia: "Jueves", corr: 34, vCorr: 442000, ejec: 0, vEjec: 0, esp: 13, vEsp: 260000, emp: 28000, adic: 0, efec: 445000, transf: 304000, total: 730000, platos: 47, mix: "34 Corr + 13 Esp (Récord)", mixBadge: "badge-good" },
              { fecha: "06.11.26", dia: "Viernes", corr: 34, vCorr: 442000, ejec: 1, vEjec: 26000, esp: 8, vEsp: 160000, emp: 26000, adic: 8000, efec: 496000, transf: 194000, total: 662000, platos: 43, mix: "34 Corr + 1 Ejec + 8 Esp", mixBadge: "badge-good" },
              { fecha: "07.11.26", dia: "Sábado", corr: 41, vCorr: 533000, ejec: 7, vEjec: 191000, esp: 8, vEsp: 160000, emp: 27000, adic: 28000, efec: 700000, transf: 300000, total: 939000, platos: 56, mix: "41 Corr + 7 Ejec + 8 Esp (Récord S1)", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "03.11.26", cat: "Cocina", desc: "Mercado semana (fruver y bodega)", prov: "El Nevado", pago: "Efectivo", val: 147400, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Cocina", desc: "Carnes (pechuga, cerdo, res)", prov: "El Barcino", pago: "Transferencia", val: 160140, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Bebidas", desc: "5L Zumo maracuyá/fruta", prov: "Pulpimorena", pago: "Transferencia", val: 56000, dest: "Bebidas" },
              { fecha: "03.11.26", cat: "Cocina", desc: "Mercado víveres", prov: "Popular", pago: "Efectivo", val: 35707, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Cocina", desc: "Salsas y aderezos", prov: "ALSUR salsamentaria", pago: "Efectivo", val: 29300, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Cocina", desc: "5 Lbs Fríjol", prov: "Popular", pago: "Efectivo", val: 28700, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Cocina", desc: "Aceite vegetal", prov: "Ara", pago: "Efectivo", val: 20000, dest: "Cocina" },
              { fecha: "03.11.26", cat: "Aseo", desc: "Detergente e insumos aseo", prov: "Ara", pago: "Efectivo", val: 10850, dest: "Aseo" },
              { fecha: "03.11.26", cat: "Cocina", desc: "Pasta y sal", prov: "Ara", pago: "Efectivo", val: 5100, dest: "Cocina" },
              { fecha: "04.11.26", cat: "Cocina", desc: "Carnes para menú del día", prov: "El Barcino", pago: "Efectivo", val: 53800, dest: "Cocina" },
              { fecha: "04.11.26", cat: "Cocina", desc: "Alitas 8 pares", prov: "Popular", pago: "Efectivo", val: 28200, dest: "Cocina" },
              { fecha: "04.11.26", cat: "Cocina", desc: "Pastas", prov: "Popular", pago: "Efectivo", val: 24000, dest: "Cocina" },
              { fecha: "04.11.26", cat: "Aseo", desc: "Empaques desechables", prov: "Plásticos y desechables", pago: "Efectivo", val: 69000, dest: "Aseo" },
              { fecha: "04.11.26", cat: "Aseo", desc: "J1 / Jabón loza", prov: "Arim", pago: "Efectivo", val: 50000, dest: "Aseo" },
              { fecha: "04.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "04.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "04.11.26", cat: "Extras", desc: "Impresiones y papelería", prov: "Copyandes", pago: "Efectivo", val: 40000, dest: "Extras" },
              { fecha: "05.11.26", cat: "Cocina", desc: "Arroz y más víveres", prov: "Cinco Menos", pago: "Transferencia", val: 92232, dest: "Cocina" },
              { fecha: "05.11.26", cat: "Cocina", desc: "Carnes para menú especial", prov: "El Barcino", pago: "Transferencia", val: 134000, dest: "Cocina" },
              { fecha: "05.11.26", cat: "Cocina", desc: "Flan para postres", prov: "Ara", pago: "Transferencia", val: 14000, dest: "Cocina" },
              { fecha: "05.11.26", cat: "Extras", desc: "8 Vasos para bebidas", prov: "Ara", pago: "Bold", val: 20000, dest: "Extras" },
              { fecha: "06.11.26", cat: "Cocina", desc: "Mercado e insumos", prov: "Cinco Menos", pago: "Transferencia", val: 35062, dest: "Cocina" },
              { fecha: "06.11.26", cat: "Cocina", desc: "Carnes menú viernes", prov: "El Barcino", pago: "Transferencia", val: 100060, dest: "Cocina" },
              { fecha: "06.11.26", cat: "Cocina", desc: "Compras cocina / menaje", prov: "Menaje", pago: "Efectivo", val: 65000, dest: "Cocina" },
              { fecha: "06.11.26", cat: "Cocina", desc: "Aceite, leche y color", prov: "D1", pago: "Transferencia", val: 24600, dest: "Cocina" },
              { fecha: "06.11.26", cat: "Aseo", desc: "100 Bolsas para domicilios", prov: "Bolsas", pago: "Efectivo", val: 6500, dest: "Aseo" },
              { fecha: "06.11.26", cat: "Aseo", desc: "Bombril y esponjas", prov: "D1", pago: "Transferencia", val: 10500, dest: "Aseo" },
              { fecha: "06.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "06.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "07.11.26", cat: "Cocina", desc: "Mercado y verduras sábado", prov: "El Nevado", pago: "Efectivo", val: 35000, dest: "Cocina" },
              { fecha: "07.11.26", cat: "Cocina", desc: "Carnes menú sábado", prov: "El Barcino", pago: "Transferencia", val: 98170, dest: "Cocina" },
              { fecha: "07.11.26", cat: "Cocina", desc: "12 Tilapias frescas", prov: "Crema marinera y tilapia", pago: "Efectivo", val: 28800, dest: "Cocina" },
              { fecha: "07.11.26", cat: "Cocina", desc: "Camarón y sal", prov: "Ara", pago: "Transferencia", val: 15000, dest: "Cocina" },
              { fecha: "07.11.26", cat: "Cocina", desc: "Postres 70", prov: "Nata", pago: "Efectivo", val: 21000, dest: "Cocina" },
              { fecha: "07.11.26", cat: "Bebidas", desc: "6kg Panela", prov: "Memo", pago: "Efectivo", val: 30000, dest: "Bebidas" }
            ],
            nominaDiaria: [
              { fecha: "03.11.26", dia: "Martes", fabio: "$ 90.000", martha: "$ 0", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "44.4%", eval: "Turno 3 Pers (Martha $0)", evalBadge: "badge-cost-good" },
              { fecha: "04.11.26", dia: "Miércoles", fabio: "$ 90.000", martha: "$ 0", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "47.4%", eval: "Turno 3 Pers ($200k)", evalBadge: "badge-cost-good" },
              { fecha: "05.11.26", dia: "Jueves", fabio: "$ 90.000", martha: "$ 0", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "27.4%", eval: "🏆 Récord Jueves (47 pl)", evalBadge: "badge-cost-good" },
              { fecha: "06.11.26", dia: "Viernes", fabio: "$ 90.000", martha: "$ 15.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 215000, pct: "32.5%", eval: "⭐ Óptimo Viernes (43 pl)", evalBadge: "badge-cost-good" },
              { fecha: "07.11.26", dia: "Sábado", fabio: "$ 90.000", martha: "$ 30.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 230000, pct: "24.5%", eval: "🏆 Récord S1 56 Platos ($939k)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>🏆 Cierre Exitoso de la Semana 1 de Noviembre (206 Platos • +$647k Netos):</strong><br>Cierre semanal con <strong>206 platos servidos</strong> (promedio 41.2 pl/día, superando ampliamente el punto de equilibrio de 33 pl/día). Las ventas alcanzaron <strong>$3.203.000 COP</strong> ($3.767.534 en caja), el <strong>Labor Cost se consolidó en 32.63%</strong> ($1.045.000 COP) y el negocio generó un <strong>superávit neto libre de +$646.879 COP (+20.20%)</strong> tras absorber el abastecimiento mayorista de toda la semana.`
          },
          2: {
            nombreSemana: "Semana 2: 09 al 14 Noviembre (Cerrada • 245 Platos • +$546k Netos)",
            subtituloSemana: "Semana 2 de Noviembre de 2026 (Lunes 09 al Sábado 14 de Noviembre • 6 Jornadas Completas)",
            cierre: "14.11.2026 • 18:10 (Semana 2 Cerrada con Récord de 61 Platos el Sábado)",
            resumenPlatos: "245 Almuerzos servidos en 6 jornadas operativas (Prom: 40.8 pl/día • Récord Sábado 14 Nov con 61 platos y Miércoles 11 Nov con 52 platos)",
            superavitBadge: "Superávit Neto Semanal: +$546.343 COP (+15.20%)",
            margenBrutoBadge: "Labor Cost: 36.44% (Sábado Óptimo: 27.0%)",
            liquidezBadge: "Arqueo Notion 14.11: $2.374.927 COP",
            badgePico: "🏆 Récord del Mes: Sábado 14 Nov (61 Platos • $925k comandas / $958k caja)",
            cajaFisica: 1972000,
            bancosDigital: 402927,
            liquidezTotal: 2374927,
            kpi: {
              ventas: 3595000,
              ventasSub: "245 almuerzos en comandas Notion (Recaudo diario en caja Sem 2: $3.718.000 COP)",
              corrPlatos: 210,
              corrSub: "$2.726.000 COP en 210 Corrientazos (75.8% de ventas • prom. $12.981 c/u)",
              ejecPlatos: 35,
              ejecLabel: "Ejecutivos (10) & Especiales (25)",
              ejecValText: "35 Platos (10 Ejec + 25 Esp)",
              ejecSub: "$750.000 COP ($255k Ejecutivos + $495k Especiales) + $82k empaques + $37k adic/postres/café",
              foodCostPct: 44.17,
              foodCostSub: "$1.587.957 COP en compras de carnes El Barcino ($762.4k), fruver El Nevado ($173.5k), aceite SabroPalma ($110k), víveres y bebidas ($164.4k)",
              laborCostPct: 36.44,
              laborCostSub: "$1.310.000 COP en 6 jornadas (Fabio, Jeydy, Karen, Martha y Brayan • Sábado al 27.0%)",
              utilidad: 546343,
              utilidadSub: "+15.20% superávit operativo neto libre en comandas (+$669.343 COP s/ recaudo de caja)",
              liquidez: 2374927,
              liquidezSub: "Arqueo Notion al 14.11.26: Efectivo ($1.972.000) + Banco ($402.927)",
              capex: 2833670,
              capexSub: "Menaje cocina + escurridor/cucharas DYC Nidelar ($70k) + cafetera Ara ($60k)"
            },
            pnl: {
              ventas: 3595000,
              efectivo: 2128000,
              transf: 1590000,
              corrVal: 2726000,
              corrPlatos: 210,
              ejecVal: 255000,
              ejecPlatos: 10,
              espVal: 495000,
              espPlatos: 25,
              empaques: 82000,
              ajustes: 37000,
              ajustesDetalle: "Adiciones ($19.000) + Postres ($12.000) + Café ($6.000) registrados en comandas Notion (Recaudo en caja fue $3.718.000, +$123.000 adicional)",
              costoMateriaPrima: 1587957,
              foodCostPct: 44.17,
              alimentosCocina: 1423557,
              alimentosCocinaDetalle: "El Barcino carnes ($762.452 en 7 compras), El Nevado fruver ($173.450), Cinco Menos ($165.405), SabroPalma aceite ($110.000), Ara ($127.950), Popular fríjol ($57.800), Salsamentaria ($16.300), Habichuela y limones ($5.200)",
              bebidas: 164400,
              bebidasDetalle: "Ara Cafetera ($60.000) + Café San Juanito 1Kg ($58.000) + Limón 2L ($22.400) + 4 Botellones Agua 20L ($24.000)",
              utilidadBruta: 2007043,
              margenBrutoPct: 55.83,
              nomina: 1310000,
              laborCostPct: 36.44,
              nominaDetalle: "6 jornadas: Lun 09 ($230k), Mar 10 ($230k encab. / $180k filas), Mié 11 ($200k), Jue 12 ($170k), Vie 13 ($230k), Sáb 14 ($250k)",
              aseo: 37400,
              aseoDetalle: "Arim limpia piso, bolsas y elementos de café ($37.400 el 13.11.26)",
              extras: 113300,
              extrasDetalle: "DYC Nidelar escurridor y cucharas ($70.000) + Publicidad WhatsApp ($35.000) + Dulces La Roda ($8.300)",
              utilidadNeta: 546343,
              margenNetoPct: 15.20
            },
            ventasDiarias: [
              { fecha: "09.11.26", dia: "Lunes", corr: 24, vCorr: 312000, ejec: 1, vEjec: 25000, esp: 0, vEsp: 0, emp: 18000, adic: 7000, efec: 227000, transf: 150000, total: 362000, platos: 25, mix: "24 Corr + 1 Ejec (+Postres $3k)", mixBadge: "badge-info" },
              { fecha: "10.11.26", dia: "Martes", corr: 39, vCorr: 507000, ejec: 0, vEjec: 0, esp: 0, vEsp: 0, emp: 8000, adic: 4000, efec: 322000, transf: 201000, total: 519000, platos: 39, mix: "39 Corrientazos (Sobre Meta)", mixBadge: "badge-good" },
              { fecha: "11.11.26", dia: "Miércoles", corr: 42, vCorr: 546000, ejec: 2, vEjec: 52000, esp: 8, vEsp: 162000, emp: 10000, adic: 4500, efec: 363000, transf: 416000, total: 774500, platos: 52, mix: "42 Corr + 2 Ejec + 8 Esp (Pico Mié)", mixBadge: "badge-good" },
              { fecha: "12.11.26", dia: "Jueves", corr: 29, vCorr: 376000, ejec: 1, vEjec: 25000, esp: 2, vEsp: 40000, emp: 8000, adic: 5000, efec: 204000, transf: 257000, total: 454000, platos: 32, mix: "29 Corr + 1 Ejec + 2 Esp", mixBadge: "badge-info" },
              { fecha: "13.11.26", dia: "Viernes", corr: 28, vCorr: 364000, ejec: 2, vEjec: 52000, esp: 6, vEsp: 120000, emp: 16000, adic: 8500, efec: 442000, transf: 178000, total: 560500, platos: 36, mix: "28 Corr + 2 Ejec + 6 Esp (Sobre Meta)", mixBadge: "badge-good" },
              { fecha: "14.11.26", dia: "Sábado", corr: 48, vCorr: 621000, ejec: 4, vEjec: 101000, esp: 9, vEsp: 173000, emp: 22000, adic: 8000, efec: 570000, transf: 388000, total: 925000, platos: 61, mix: "🏆 Récord Mes: 61 Platos (48 Corr + 4 Ejec + 9 Esp)", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "09.11.26", cat: "Cocina", desc: "Mercado e insumos", prov: "Cinco menos", pago: "Transferencia", val: 75714, dest: "Cocina" },
              { fecha: "09.11.26", cat: "Cocina", desc: "Carne para menú", prov: "El barcino", pago: "Transferencia", val: 177740, dest: "Cocina" },
              { fecha: "09.11.26", cat: "Cocina", desc: "Carne adicional", prov: "El barcino", pago: "Transferencia", val: 4350, dest: "Cocina" },
              { fecha: "09.11.26", cat: "Cocina", desc: "Fríjol para menú", prov: "Popular", pago: "Transferencia", val: 57800, dest: "Cocina" },
              { fecha: "09.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "09.11.26", cat: "Bebidas", desc: "Limón 2L para limonadas", prov: "Limon", pago: "Efectivo", val: 22400, dest: "Bebidas" },
              { fecha: "09.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "09.11.26", cat: "Extras", desc: "Escurridor y cucharas cocina", prov: "DYC Nidelar Sas", pago: "Efectivo", val: 70000, dest: "Extras" },
              { fecha: "10.11.26", cat: "Cocina", desc: "Verduras y vegetales de la semana", prov: "El Nevado", pago: "Transferencia", val: 173450, dest: "Cocina" },
              { fecha: "10.11.26", cat: "Cocina", desc: "Carnes menú", prov: "El barcino", pago: "Transferencia", val: 76542, dest: "Cocina" },
              { fecha: "10.11.26", cat: "Cocina", desc: "Sal y mechero cocina", prov: "Ara", pago: "Transferencia", val: 13040, dest: "Cocina" },
              { fecha: "10.11.26", cat: "Extras", desc: "Pauta publicitaria WhatsApp", prov: "WhatsApp", pago: "Transferencia", val: 35000, dest: "Marketing" },
              { fecha: "11.11.26", cat: "Cocina", desc: "Carnes menú miércoles", prov: "El barcino", pago: "Transferencia", val: 64500, dest: "Cocina" },
              { fecha: "11.11.26", cat: "Cocina", desc: "Aceite, huevos y leche", prov: "Ara", pago: "Transferencia", val: 31070, dest: "Cocina" },
              { fecha: "11.11.26", cat: "Cocina", desc: "Mostaza y mayonesa", prov: "Salsamentaria", pago: "Efectivo", val: 16300, dest: "Cocina" },
              { fecha: "11.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Carnes menú jueves", prov: "El barcino", pago: "Transferencia", val: 147000, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Bidón de Aceite", prov: "SabroPalma", pago: "Transferencia", val: 110000, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Mercado reposición", prov: "Ara", pago: "Transferencia", val: 67890, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Gulupa, Cebolla y Plátanos", prov: "Cinco Menos", pago: "Transferencia", val: 13400, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Arroz", prov: "Ara", pago: "Transferencia", val: 6600, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Cocina", desc: "Limones", prov: "Limones", pago: "Transferencia", val: 2000, dest: "Cocina" },
              { fecha: "12.11.26", cat: "Extras", desc: "Dulces de cortesía", prov: "La Roda", pago: "Transferencia", val: 8300, dest: "Extras" },
              { fecha: "13.11.26", cat: "Cocina", desc: "Carne menú viernes", prov: "El barcino", pago: "Transferencia", val: 122320, dest: "Cocina" },
              { fecha: "13.11.26", cat: "Bebidas", desc: "Cafetera", prov: "Ara", pago: "Transferencia", val: 60000, dest: "Bebidas" },
              { fecha: "13.11.26", cat: "Bebidas", desc: "Café 1Kg", prov: "San Juanito", pago: "Transferencia", val: 58000, dest: "Bebidas" },
              { fecha: "13.11.26", cat: "Cocina", desc: "Mercado viernes", prov: "Cinco menos", pago: "Transferencia", val: 42118, dest: "Cocina" },
              { fecha: "13.11.26", cat: "Aseo", desc: "Limpia piso, bolsas y cosas de café", prov: "Arim", pago: "Efectivo", val: 37400, dest: "Aseo" },
              { fecha: "13.11.26", cat: "Bebidas", desc: "Agua 20L botellón", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "13.11.26", cat: "Cocina", desc: "Habichuela 2Lb", prov: "Habichuela", pago: "Efectivo", val: 3200, dest: "Cocina" },
              { fecha: "14.11.26", cat: "Cocina", desc: "Carnes récord sábado (61 platos)", prov: "El barcino", pago: "Transferencia", val: 175000, dest: "Cocina" },
              { fecha: "14.11.26", cat: "Cocina", desc: "Mercado sábado", prov: "Cinco menos", pago: "Efectivo", val: 34173, dest: "Cocina" },
              { fecha: "14.11.26", cat: "Cocina", desc: "Lentejas", prov: "Ara", pago: "Efectivo", val: 9350, dest: "Cocina" }
            ],
            nominaDiaria: [
              { fecha: "09.11.26", dia: "Lunes", fabio: "$ 90.000", martha: "$ 30.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 230000, pct: "63.5%", eval: "Turno 4 Pers (25 pl)", evalBadge: "badge-cost-warn" },
              { fecha: "10.11.26", dia: "Martes", fabio: "$ 90.000", martha: "$ 30.000", karen: "$ 50.000 (Encab.)", jeydy: "$ 60.000", total: 230000, pct: "44.3%", eval: "Turno 39 Platos ($180k filas)", evalBadge: "badge-cost-good" },
              { fecha: "11.11.26", dia: "Miércoles", fabio: "$ 90.000", martha: "$ 0", karen: "$ 50.000", jeydy: "$ 60.000", total: 200000, pct: "25.8%", eval: "🏆 Pico Miércoles 52 Platos ($774.5k)", evalBadge: "badge-cost-good" },
              { fecha: "12.11.26", dia: "Jueves", fabio: "$ 30.000 (Ajuste)", martha: "$ 30.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 170000, pct: "37.4%", eval: "⭐ Turno Optimizado ($170k • 32 pl)", evalBadge: "badge-cost-good" },
              { fecha: "13.11.26", dia: "Viernes", fabio: "$ 90.000", martha: "$ 30.000", karen: "$ 50.000", jeydy: "$ 60.000", total: 230000, pct: "41.0%", eval: "Buen Viernes (36 platos • $560.5k)", evalBadge: "badge-cost-good" },
              { fecha: "14.11.26", dia: "Sábado", fabio: "$ 110.000 (Récord)", martha: "$ 30.000", karen: "$ 50.000", jeydy: "Brayan: $ 60.000", total: 250000, pct: "27.0%", eval: "🏆 Récord Mes: 61 Platos ($925k com. / $958k caja)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>🏆 Cierre Exitoso de la Semana 2 de Noviembre (245 Platos • Récord Sábado 61 Platos • +$546k Netos):</strong><br>La Semana 2 cerró sus 6 jornadas operativas con <strong>245 almuerzos servidos</strong> (promedio de 40.8 platos/día, superando en +39 platos a la Semana 1), coronada por el <strong>récord de noviembre el sábado 14 de noviembre con 61 platos</strong> ($925.000 en comandas y $958.000 en caja). El Labor Cost del sábado bajó al <strong>27.0%</strong> ($250.000 COP).`
          },
          3: {
            nombreSemana: "Semana 3: 14 al 19 Diciembre (Cierre Completo • 412 Platos • +$2.27M)",
            subtituloSemana: "Semana 3 de Diciembre de 2026 (Lunes 14 al Sábado 19 de Diciembre • 6 Jornadas)",
            cierre: "19.12.2026 • 22:05 (Cierre Completo Semana 3: Lun 14 – Sáb 19 Ventas, Dinero, Nómina y Compras)",
            resumenPlatos: "412 Almuerzos servidos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
            superavitBadge: "Superávit Operativo Sem 3: +$2.273.464 COP (+38.12%)",
            margenBrutoBadge: "Labor Cost: 25.65% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Sem 3: $6.203.250 COP",
            badgePico: "Vie 18 Dic • 80 Platos ($1.164.5k)",
            cajaFisica: 4063250,
            bancosDigital: 2140000,
            liquidezTotal: 6203250,
            kpi: {
              ventas: 5964500,
              ventasSub: "412 almuerzos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
              corrPlatos: 350,
              corrSub: "$4.452.500 COP en 350 Corrientazos (74.6% de ventas • prom. $12.721 c/u)",
              ejecPlatos: 62,
              ejecLabel: "Ejecutivos (8) & Especiales (54)",
              ejecValText: "62 Platos (8 Ejec + 54 Esp)",
              ejecSub: "$1.284.000 COP ($204k Ejec + $1.080k Esp) + $131k empaques + $97k adic/postres/café",
              foodCostPct: 30.98,
              foodCostSub: "$1.847.846 COP en compras de cocina ($1.733.3k) y bebidas ($114.5k)",
              laborCostPct: 25.65,
              laborCostSub: "$1.530.000 COP en 6 jornadas (Lun–Sáb; Mar $230k, resto $260k)",
              utilidad: 2273464,
              utilidadSub: "+38.12% utilidad operativa (tras compras, ventas y nómina Lun–Sáb; antes de fijos)",
              liquidez: 6203250,
              liquidezSub: "Efectivo ($4.063.250) + Transferencias ($2.140.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 5964500,
              efectivo: 4063250,
              transf: 2140000,
              corrVal: 4452500,
              corrPlatos: 350,
              ejecVal: 204000,
              ejecPlatos: 8,
              espVal: 1080000,
              espPlatos: 54,
              empaques: 131000,
              ajustes: 97000,
              ajustesDetalle: "Adiciones ($58.000) + Postres ($18.000) + Café Neto ($15.000) + Bolsa Café ($6.000) registrados en Notion",
              costoMateriaPrima: 1847846,
              foodCostPct: 30.98,
              alimentosCocina: 1733346,
              alimentosCocinaDetalle: "Lun 14 ($268.2k) + Mar 15 ($380.8k) + Mié 16 ($212.1k) + Jue 17 ($377.4k) + Vie 18: El Barcino ($252.6k), Popular ($43k) + Sáb 19: El Barcino ($185.5k), Calle ($11.3k), Farduss ($2.6k)",
              bebidas: 114500,
              bebidasDetalle: "Agua Lun–Vie ($50k) + Pulpimorena 5L limón ($59.5k) + Sáb 19 Hielo ($5k)",
              utilidadBruta: 4116654,
              margenBrutoPct: 69.02,
              nomina: 1530000,
              laborCostPct: 25.65,
              nominaDetalle: "6 jornadas: Lun 14 ($260k) + Mar 15 ($230k) + Mié 16 ($260k) + Jue 17 ($260k) + Vie 18 ($260k) + Sáb 19 ($260k)",
              aseo: 189990,
              aseoDetalle: "Mié 16 Ara ($10.400) + Jue 17 Plásticos ($94.600) + Vie 18 Popular guantes ($7.790) + Sáb 19 Plásticos ($77.200)",
              extras: 123200,
              extrasDetalle: "Chantel ($10k) + Dollarcity ($56.5k) + Gasolina ($10k) + La Rosa Mentas ($16.6k) + Encendedor ($12k) + Vie 18 Natilla ($8k), Popular delantal ($10.1k)",
              utilidadNeta: 2273464,
              margenNetoPct: 38.12
            },
            ventasDiarias: [
              { fecha: "14.12.26", dia: "Lunes", corr: 57, vCorr: 721500, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 6000, adic: 33000, efec: 665500, transf: 287000, total: 925500, platos: 65, mix: "57 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" },
              { fecha: "15.12.26", dia: "Martes", corr: 59, vCorr: 753000, ejec: 0, vEjec: 0, esp: 5, vEsp: 100000, emp: 19000, adic: 18000, efec: 556650, transf: 351000, total: 890000, platos: 64, mix: "59 Corr + 5 Esp", mixBadge: "badge-good" },
              { fecha: "16.12.26", dia: "Miércoles", corr: 55, vCorr: 698000, ejec: 3, vEjec: 76000, esp: 14, vEsp: 280000, emp: 26000, adic: 5500, efec: 662000, transf: 490000, total: 1085500, platos: 72, mix: "55 Corr + 3 Ejec + 14 Esp", mixBadge: "badge-good" },
              { fecha: "17.12.26", dia: "Jueves", corr: 61, vCorr: 777000, ejec: 1, vEjec: 26000, esp: 9, vEsp: 180000, emp: 40000, adic: 4500, efec: 712100, transf: 395000, total: 1027500, platos: 71, mix: "61 Corr + 1 Ejec + 9 Esp", mixBadge: "badge-good" },
              { fecha: "18.12.26", dia: "Viernes", corr: 66, vCorr: 842000, ejec: 2, vEjec: 52000, esp: 12, vEsp: 240000, emp: 18000, adic: 12500, efec: 807000, transf: 383000, total: 1164500, platos: 80, mix: "66 Corr + 2 Ejec + 12 Esp", mixBadge: "badge-good" },
              { fecha: "19.12.26", dia: "Sábado", corr: 52, vCorr: 661000, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 22000, adic: 23500, efec: 660000, transf: 234000, total: 871500, platos: 60, mix: "52 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "14.12.26", cat: "Cocina", desc: "Fact. PUVE16544: Pulpa cerdo 3.255kg ($52.08k), Lomo ancho 2.05kg ($86.1k), Pecho 1.495kg ($38.87k), Pernil 3.46kg ($34.6k), Molida 1.005kg ($22.11k), Tocino 1.15kg ($13.8k), Hueso rojo 1.72kg ($8.6k)", prov: "El Barcino", pago: "Crédito", val: 256160, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Cocina", desc: "10 plátanos verdes + 2 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 12000, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 18.9L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Extras", desc: "Torta", prov: "Chantel", pago: "Efectivo", val: 10000, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363054: Soporte acero inox ($7k), Cesta organizadora ($7k), Limpiavidrios ventosa ($6k), Pegamento gel ($4k), Bolsa ($500) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 24500, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363109: Tablero espuma borrado en seco ($16k) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 16000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Hueso rojo 2.09kg ($10.45k), Pierna pernil 6.99kg ($69.9k), Pulpa cerdo 3.14kg ($50.24k)", prov: "El Barcino", pago: "Crédito", val: 130590, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "5 libras de mollejas ($31.000 + $124 4x1000 — Nu Bre-B)", prov: "Che Criollo", pago: "Transferencia", val: 31124, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. 6FVE-33176: 5 Batavias ($13.75k), Guineo ($3.93k), Yuca ($4.245k), Zanahoria ($4.75k), Bolsa ($450)", prov: "Farduss", pago: "Transferencia", val: 27125, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Recibo 0635: Mercado verduras y papa ($167.460) + Acarreo ($10.000)", prov: "El Nevado", pago: "Efectivo", val: 177460, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "15.12.26", cat: "Extras", desc: "Gasolina (Tarjeta)", prov: "Estación de Servicio", pago: "Transferencia", val: 10000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. J14B287902: 1 cubeta de huevos Tipo A (solo 1 de 2 en factura)", prov: "Ara", pago: "Efectivo", val: 14490, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. J14A419471: Leche entera 900ml ($3.150)", prov: "Ara", pago: "Transferencia", val: 3150, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Aseo", desc: "Fact. J14A419471: Desengrasante Agentex ($2.450) + Lavaloza 1000g+ ($7.950)", prov: "Ara", pago: "Transferencia", val: 10400, dest: "Higiene" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. PUVE16694: Ala 10.98kg ($76.86k), Costilla ($42.7k), Lomo ($33.81k), Hígado ($31.255k), Tocino ($14.28k), Hueso ($3.075k)", prov: "El Barcino", pago: "Crédito", val: 201980, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Extras", desc: "Fact. C12-184647: 2x Mentas Chao Fresa x100 ($16.600) — Mastercard Débito", prov: "Cigarrería La Rosa", pago: "Transferencia", val: 16600, dest: "Atención" },
              { fecha: "16.12.26", cat: "Extras", desc: "Encendedor eléctrico", prov: "Varios", pago: "Efectivo", val: 12000, dest: "Extras" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Cocina", desc: "4 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 2000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "5 L de zumo de limón ($11.900/L)", prov: "Pulpimorena", pago: "Transferencia", val: 59500, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 6FVE-33708: Arroz Florhuila x @ ($47.3k), Aguacate ($5.44k), Arveja ($3.6k), 2 Batavias ($4.6k), Habichuela ($2.574k), Refisal 1kg ($3k)", prov: "Farduss", pago: "Efectivo", val: 66514, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Extras", desc: "Fact. F9I1-1111887 (Ipanema): Tablero espuma borrado en seco ($16k)", prov: "Dollarcity", pago: "Efectivo", val: 16000, dest: "Extras" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 10000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 8FVE-37732: 3 Batavias ($6.9k), Plátano 1.2kg ($3.6k), Zanahoria 1.4kg ($2.66k)", prov: "Farduss", pago: "Efectivo", val: 13160, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 11000, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "1 cubeta de huevos", prov: "Ara", pago: "Transferencia", val: 15000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Aseo", desc: "50 Empaques J1 ($25k), 3 paq. Cubiertos x100 c/u ($14.4k), 3 L-1 ($7.2k), 2 Popular x60 ($18k), 2 Bolsas 10kg ($13k), 2 Bolsas 2kg ($6k), 2 Bolsas jugo ($5k), Domicilio ($6k)", prov: "Plásticos y Desechables", pago: "Transferencia", val: 94600, dest: "Empaques" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. PUVE16778: Lomo ancho 1.96kg ($82.32k), Molida 1.07kg ($23.54k), Pernil 3.345kg ($33.45k), Pechuga 1.31kg ($20.96k), Costilla res 2.075kg ($39.425k), Pulpa cerdo 3.895kg ($70.11k)", prov: "El Barcino", pago: "Crédito", val: 269805, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. J14B288886: Sal Refisal 1000g (Tarj. Deb/Cred)", prov: "Ara", pago: "Transferencia", val: 2900, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Tocino carnú 1.185kg ($14.22k), Lengua 2.76kg ($55.2k), Hueso rojo 2.095kg ($10.475k), Pernil 4.03kg ($40.3k), Pulpa cerdo 2.9kg ($52.2k), Milanesa 3.045kg ($79.17k) + $1.006 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 252571, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Extras", desc: "Natilla Clientes", prov: "Natilla", pago: "Efectivo", val: 8000, dest: "Atención" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Fact. HD44100: Filete tilapia 1.266kg ($31.65k), 2 Maíz peto 500g ($3.4k), 2 Fríjol Nima 460g ($7.9k)", prov: "Popular", pago: "Efectivo", val: 42950, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Aseo", desc: "Fact. HD44100: 1 Guante Eterna T-9 Cocina Max", prov: "Popular", pago: "Efectivo", val: 7790, dest: "Higiene" },
              { fecha: "18.12.26", cat: "Extras", desc: "Fact. HD44100: 1 Delantal Occidente en tela", prov: "Popular", pago: "Efectivo", val: 10100, dest: "Dotación" },
              { fecha: "18.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Fact. 6FVE-34264: 0.75kg Naranja común", prov: "Farduss", pago: "Efectivo", val: 2550, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "5 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 5300, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Pulpa cerdo 3.93kg ($70.74k), Hueso cerdo 2.965kg ($4.448k), Pernil 4.47kg ($44.7k), Lomo ancho 1.545kg ($64.89k) + $739 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 185517, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 6000, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Bebidas", desc: "Bolsa de hielo", prov: "Varios", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Aseo", desc: "4 Contenedor #16 ($50.000) + 4 Toallas Tizu ($27.200)", prov: "Plásticos y Desechables", pago: "Efectivo", val: 77200, dest: "Empaques" }
            ],
            nominaDiaria: [
              { fecha: "14.12.26", dia: "Lunes", equipo: "Fabio ($90k, 8h), Jeydy ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "15.12.26", dia: "Martes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "16.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "17.12.26", dia: "Jueves", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "18.12.26", dia: "Viernes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "19.12.26", dia: "Sábado", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 }
            ],
            bannerNomina: `<strong>🔥 SEMANA 3 DICIEMBRE (14–19 Dic • 6 Jornadas • 412 Platos • $5.964.500 Ventas):</strong><br>Food Cost 30.98% ($1.847.846), Labor Cost 25.65% ($1.530.000), Aseo ($189.990), Extras ($123.200) → <strong>Utilidad operativa +$2.273.464 COP (+38.12%)</strong>.`
          },
          4: {
            nombreSemana: "Semana 4: 22 al 30 Noviembre (Cierre de Mes • 7 Jornadas • Récord Histórico)",
            subtituloSemana: "Cierre Noviembre 2026 (7 Jornadas • 436 Platos • Promedio 62.3 Platos/Día)",
            cierre: "30.11.2026 • Cierre Noviembre (Lun 30: 61 Platos • $860.000 caja • Nómina $230.000)",
            resumenPlatos: "7 jornadas (23-30 Nov): 436 platos servidos (62.3/día) • 366 Corrientazos + 64 Especiales + 6 Ejecutivos",
            superavitBadge: "Superávit Operativo Sem 4: +$2.145.844 COP (+32.9% • Cierre Nov 30)",
            margenBrutoBadge: "Margen Bruto: 64.4% (Food Cost 35.6% 🔥 • Labor Cost 25.1%)",
            liquidezBadge: "Liquidez Real (Cierre 30.11): $2.579.482 ($2.287k Efec + $292.5k Banco)",
            badgePico: "🏆 RÉCORD ABSOLUTO Sáb 28 Nov: 69 Platos ($1.114.700 caja • 16 Esp + 3 Ejec)",
            cajaFisica: 2287000,
            bancosDigital: 292482,
            liquidezTotal: 2579482,
            kpi: {
              ventas: 6531650,
              ventasSub: "7 jornadas (23-30 Nov) • Promedio $933.093/día • Dos días > $1.1M (Mié y Sáb)",
              corrPlatos: 366,
              corrSub: "$4.644.000 COP en 366 Corrientazos (52.3/día)",
              ejecPlatos: 70,
              ejecLabel: "Ejecutivos & Especiales",
              ejecValText: "64 Esp / 6 Ejec",
              ejecSub: "$1.280.000 Especiales + $155.000 Ejecutivos + $159.000 Empaques + $103.500 Adic/Café/Postres",
              foodCostPct: 35.6,
              foodCostSub: "$2.322.097 COP (Cocina $2.152.297 + Bebidas $169.800 • ¡Excelente cierre de mes!)",
              laborCostPct: 25.1,
              laborCostSub: "$1.640.000 COP en 7 jornadas (promedio $234.3k/día • ¡Gran control!)",
              utilidad: 2145844,
              utilidadSub: "Margen neto operativo 32.9% • Noviembre cierra con +$2.010.082 netos libres tras fijos",
              liquidez: 2579482,
              liquidezSub: "Efectivo real $2.287.000 + Banco/Transf $292.482 (cierre 30.11.26 Notion)",
              capex: 2968670,
              capexSub: "Equipos y menaje 100% operativos para cierre de mes"
            },
            pnl: {
              ventas: 6531650,
              efectivo: 4296650,
              transf: 2235000,
              corrVal: 4644000,
              corrPlatos: 366,
              ejecVal: 155000,
              ejecPlatos: 6,
              espVal: 1280000,
              espPlatos: 64,
              empaques: 159000,
              ajustes: 293650,
              ajustesDetalle: "Adiciones/Café/Postres ($103.500) + ajuste positivo de caja vs comandas",
              costoMateriaPrima: 2322097,
              foodCostPct: 35.6,
              alimentosCocina: 2152297,
              alimentosCocinaDetalle: "Dom 22 ($84.2k) + Lun 23 ($251.2k) + Mar 24 ($339k) + Mié 25 ($228.5k) + Jue 26 ($248.2k) + Vie 27 ($327.1k) + Sáb 28 ($278.8k) + Dom 29 ($142.4k) + Lun 30 ($253k)",
              bebidas: 169800,
              bebidasDetalle: "San Juanito ($23k) + Garrafón ($54.1k) + Pulpimorena ($33.7k) + Agua ($30k) + Panela/Otros ($29k)",
              utilidadBruta: 4209553,
              margenBrutoPct: 64.4,
              nomina: 1640000,
              laborCostPct: 25.1,
              nominaDetalle: "Lun 23 ($200k) + Mar 24 ($260k) + Mié 25 ($260k) + Jue 26 ($230k) + Vie 27 ($230k) + Sáb 28 ($230k) + Lun 30 ($230k)",
              aseo: 295800,
              aseoDetalle: "Plásticos/Empaques ($245.9k) + Ara Jabones ($22k) + Lavalozas ($11k) + Papelería ($11k) + Toalla D1 ($5.9k)",
              extras: 127909,
              extrasDetalle: "Gasolina ($50k) + TikTok ($21.5k) + La Roda ($16.6k) + Tienda ($14k) + Helados ($12.8k) + Caucho ($10k) + Parq ($3k) | Fijos mes: $1.805.300",
              utilidadNeta: 2145844,
              margenNetoPct: 32.9
            },
            ventasDiarias: [
              { fecha: "23.11.26", dia: "Lunes", corr: 45, vCorr: 605000, ejec: 0, vEjec: 0, esp: 10, vEsp: 200000, emp: 18000, adic: 6000, efec: 749200, transf: 95000, total: 844200, platos: 55, mix: "45 Corr + 10 Esp + 0 Ejec", mixBadge: "badge-good" },
              { fecha: "24.11.26", dia: "Martes", corr: 52, vCorr: 662000, ejec: 0, vEjec: 0, esp: 5, vEsp: 100000, emp: 26000, adic: 11500, efec: 472200, transf: 292000, total: 764200, platos: 57, mix: "52 Corr + 5 Esp + 0 Ejec", mixBadge: "badge-good" },
              { fecha: "25.11.26", dia: "Miércoles", corr: 54, vCorr: 679000, ejec: 0, vEjec: 0, esp: 14, vEsp: 280000, emp: 28000, adic: 31500, efec: 806550, transf: 350000, total: 1156550, platos: 68, mix: "54 Corr + 14 Esp + 0 Ejec", mixBadge: "badge-good" },
              { fecha: "26.11.26", dia: "Jueves", corr: 50, vCorr: 628000, ejec: 0, vEjec: 0, esp: 8, vEsp: 160000, emp: 14000, adic: 10500, efec: 455000, transf: 341000, total: 796000, platos: 58, mix: "50 Corr + 8 Esp + 0 Ejec", mixBadge: "badge-good" },
              { fecha: "27.11.26", dia: "Viernes", corr: 58, vCorr: 710000, ejec: 1, vEjec: 25000, esp: 9, vEsp: 180000, emp: 22000, adic: 15000, efec: 591000, transf: 405000, total: 996000, platos: 68, mix: "58 Corr + 9 Esp + 1 Ejec", mixBadge: "badge-good" },
              { fecha: "28.11.26", dia: "Sábado", corr: 50, vCorr: 650000, ejec: 3, vEjec: 79000, esp: 16, vEsp: 320000, emp: 23000, adic: 19000, efec: 654700, transf: 460000, total: 1114700, platos: 69, mix: "50 Corr + 16 Esp + 3 Ejec", mixBadge: "badge-good" },
              { fecha: "30.11.26", dia: "Lunes", corr: 57, vCorr: 710000, ejec: 2, vEjec: 51000, esp: 2, vEsp: 40000, emp: 28000, adic: 10000, efec: 568000, transf: 292000, total: 860000, platos: 61, mix: "57 Corr + 2 Esp + 2 Ejec", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "22.11.26", cat: "Cocina", desc: "Mercado pre-semana", prov: "Nevado", pago: "Transferencia", val: 35000, dest: "Cocina" },
              { fecha: "22.11.26", cat: "Cocina", desc: "Color / Sal / Azúcar / Ají", prov: "D1", pago: "Transferencia", val: 33170, dest: "Cocina" },
              { fecha: "22.11.26", cat: "Aseo", desc: "Jabones aseo", prov: "Ara", pago: "Transferencia", val: 22000, dest: "Aseo" },
              { fecha: "22.11.26", cat: "Cocina", desc: "Apio y Aguacate", prov: "SurAbastos", pago: "Transferencia", val: 16000, dest: "Cocina" },
              { fecha: "22.11.26", cat: "Bebidas", desc: "Cafe Borbon 250LB", prov: "San Juanito Cafe", pago: "Transferencia", val: 23000, dest: "Bebidas" },
              { fecha: "23.11.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 125915, dest: "Cocina" },
              { fecha: "23.11.26", cat: "Cocina", desc: "5 perniles de pollo", prov: "Popular", pago: "Transferencia", val: 36400, dest: "Cocina" },
              { fecha: "23.11.26", cat: "Cocina", desc: "Papa francesa", prov: "Salsamentaria", pago: "Transferencia", val: 16500, dest: "Cocina" },
              { fecha: "23.11.26", cat: "Aseo", desc: "Empaque para cubiertos", prov: "Plásticos y desechables", pago: "Efectivo", val: 4500, dest: "Aseo" },
              { fecha: "23.11.26", cat: "Cocina", desc: "Mercado cocina", prov: "Ara", pago: "Transferencia", val: 72400, dest: "Cocina" },
              { fecha: "24.11.26", cat: "Cocina", desc: "Carne", prov: "El Barcino", pago: "Efectivo", val: 150000, dest: "Cocina" },
              { fecha: "24.11.26", cat: "Extras", desc: "Caucho para pitadora", prov: "Repuesto cocina", pago: "Efectivo", val: 10000, dest: "Extras" },
              { fecha: "24.11.26", cat: "Cocina", desc: "Mercado", prov: "El Nevado SurAbastos", pago: "Transferencia", val: 189000, dest: "Cocina" },
              { fecha: "24.11.26", cat: "Aseo", desc: "J1 y kit de cubiertos", prov: "Plásticos y desechables", pago: "Transferencia", val: 53500, dest: "Aseo" },
              { fecha: "25.11.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 199000, dest: "Cocina" },
              { fecha: "25.11.26", cat: "Cocina", desc: "Salsa mostaza y salsa BBQ", prov: "Salsamentaria", pago: "Efectivo", val: 20900, dest: "Cocina" },
              { fecha: "25.11.26", cat: "Bebidas", desc: "1 kg panela", prov: "Ara", pago: "Efectivo", val: 8000, dest: "Bebidas" },
              { fecha: "25.11.26", cat: "Extras", desc: "Tanqueada gasolina", prov: "Gasolina", pago: "Efectivo", val: 30000, dest: "Extras" },
              { fecha: "25.11.26", cat: "Cocina", desc: "1 aguacate", prov: "Mercado", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "25.11.26", cat: "Cocina", desc: "3 plátanos verdes", prov: "Mercado", pago: "Efectivo", val: 3600, dest: "Cocina" },
              { fecha: "25.11.26", cat: "Bebidas", desc: "Fuze Tea", prov: "Ara", pago: "Efectivo", val: 4000, dest: "Bebidas" },
              { fecha: "25.11.26", cat: "Bebidas", desc: "2 Powerade", prov: "Dollarcity", pago: "Transferencia", val: 6000, dest: "Bebidas" },
              { fecha: "26.11.26", cat: "Cocina", desc: "Carne", prov: "El Barcino", pago: "Transferencia", val: 145500, dest: "Cocina" },
              { fecha: "26.11.26", cat: "Aseo", desc: "Empaques", prov: "Plásticos y desechables", pago: "Efectivo", val: 12000, dest: "Aseo" },
              { fecha: "26.11.26", cat: "Cocina", desc: "Crema de leche y paquete de chorizos", prov: "AlSur Centro Logístico", pago: "Efectivo", val: 34800, dest: "Cocina" },
              { fecha: "26.11.26", cat: "Cocina", desc: "Azúcar, batavia, huevo, panela, aguacate, yuca", prov: "Cinco Menos", pago: "Transferencia", val: 58062, dest: "Cocina" },
              { fecha: "26.11.26", cat: "Bebidas", desc: "Agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "26.11.26", cat: "Cocina", desc: "Plátano verde", prov: "Mercado", pago: "Efectivo", val: 6300, dest: "Cocina" },
              { fecha: "26.11.26", cat: "Aseo", desc: "Toalla absorbente", prov: "D1", pago: "Transferencia", val: 5900, dest: "Aseo" },
              { fecha: "26.11.26", cat: "Cocina", desc: "Alpiste", prov: "Tienda", pago: "Efectivo", val: 3500, dest: "Cocina" },
              { fecha: "27.11.26", cat: "Cocina", desc: "Mercado", prov: "Popular", pago: "Transferencia", val: 52550, dest: "Cocina" },
              { fecha: "27.11.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 166500, dest: "Cocina" },
              { fecha: "27.11.26", cat: "Extras", desc: "Publicidad TikTok", prov: "TikTok", pago: "Transferencia", val: 21500, dest: "Extras" },
              { fecha: "27.11.26", cat: "Cocina", desc: "Mercado", prov: "El Nevado", pago: "Transferencia", val: 108000, dest: "Cocina" },
              { fecha: "27.11.26", cat: "Bebidas", desc: "Garrafón de agua", prov: "Agua", pago: "Efectivo", val: 54100, dest: "Bebidas" },
              { fecha: "27.11.26", cat: "Bebidas", desc: "Recarga botellón 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "28.11.26", cat: "Cocina", desc: "Salsa BBQ, crema de leche y varios", prov: "Salsamentaria", pago: "Transferencia", val: 71800, dest: "Cocina" },
              { fecha: "28.11.26", cat: "Cocina", desc: "Arroz, plátano, huevo, jamón", prov: "Ara", pago: "Efectivo", val: 33500, dest: "Cocina" },
              { fecha: "28.11.26", cat: "Cocina", desc: "5 plátanos maduros", prov: "Mercado", pago: "Efectivo", val: 4800, dest: "Cocina" },
              { fecha: "28.11.26", cat: "Aseo", desc: "4 lavalozas", prov: "Tienda / Aseo", pago: "Transferencia", val: 11000, dest: "Aseo" },
              { fecha: "28.11.26", cat: "Cocina", desc: "1 batavia y 2 sobres Fuze Tea", prov: "Ara", pago: "Transferencia", val: 8000, dest: "Cocina" },
              { fecha: "28.11.26", cat: "Bebidas", desc: "Hielo", prov: "Hielo Foca", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "24.11.26", cat: "Bebidas", desc: "Agua 40L", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
              { fecha: "28.11.26", cat: "Cocina", desc: "Carnes", prov: "Barcino", pago: "Transferencia", val: 160700, dest: "Cocina" },
              { fecha: "28.11.26", cat: "Bebidas", desc: "3 L Zumo", prov: "Pulpimorena", pago: "Transferencia", val: 33700, dest: "Bebidas" },
              { fecha: "28.11.26", cat: "Aseo", desc: "J1/Sopera/Bolsas", prov: "Plásticos y desechables", pago: "Transferencia", val: 169000, dest: "Aseo" },
              { fecha: "29.11.26", cat: "Cocina", desc: "Mercado", prov: "El Nevado", pago: "Transferencia", val: 60400, dest: "Cocina" },
              { fecha: "29.11.26", cat: "Extras", desc: "Domicilios", prov: "Gasolina", pago: "Transferencia", val: 20000, dest: "Extras" },
              { fecha: "29.11.26", cat: "Cocina", desc: "Mercado de abarrotes, pastas y varios", prov: "Mercado Superior", pago: "Efectivo", val: 82000, dest: "Cocina" },
              { fecha: "30.11.26", cat: "Bebidas", desc: "Agua 40L", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
              { fecha: "30.11.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 231500, dest: "Cocina" },
              { fecha: "30.11.26", cat: "Extras", desc: "2 helados", prov: "Heladería", pago: "Transferencia", val: 12800, dest: "Extras" },
              { fecha: "30.11.26", cat: "Extras", desc: "Bebida", prov: "Tienda", pago: "Credito", val: 14000, dest: "Extras" },
              { fecha: "30.11.26", cat: "Extras", desc: "Parqueadero", prov: "Parqueadero", pago: "Credito", val: 3000, dest: "Extras" },
              { fecha: "30.11.26", cat: "Extras", desc: "Dulces", prov: "La roda", pago: "Transferencia", val: 16609, dest: "Extras" },
              { fecha: "30.11.26", cat: "Aseo", desc: "Bolsas x kilo", prov: "Plásticos y desechables", pago: "Transferencia", val: 6900, dest: "Aseo" },
              { fecha: "30.11.26", cat: "Cocina", desc: "Paquete papa francesa", prov: "Salsamentaria", pago: "Transferencia", val: 16500, dest: "Cocina" },
              { fecha: "30.11.26", cat: "Cocina", desc: "Aguacate", prov: "Mercado", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "30.11.26", cat: "Aseo", desc: "Cinta, papel y marcador", prov: "Papelería", pago: "Transferencia", val: 11000, dest: "Aseo" }
            ],
            nominaDiaria: [
              { fecha: "23.11.26", dia: "Lunes", fabio: "$ 0 (Sin turno)", martha: "$ 60.000 (8h)", karen: "$ 50.000 (8h)", jeydy: "$ 90.000 (8h)", total: 200000, pct: "23.7%", eval: "🔥 Excelente Lunes 55 Platos ($844.2k caja • Labor 23.7%)", evalBadge: "badge-cost-good" },
              { fecha: "24.11.26", dia: "Martes", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h) + M. Jose: $ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 260000, pct: "34.0%", eval: "🔥 Gran Martes 57 Platos ($764.2k caja • Labor 34.0%)", evalBadge: "badge-cost-good" },
              { fecha: "25.11.26", dia: "Miércoles", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h) + M. Jose: $ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 260000, pct: "22.5%", eval: "🏆 RÉCORD 68 Platos ($1.156.5k caja • Labor 22.5%)", evalBadge: "badge-cost-good" },
              { fecha: "26.11.26", dia: "Jueves", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "28.9%", eval: "🔥 Gran Jueves 58 Platos ($796k caja • Labor 28.9%)", evalBadge: "badge-cost-good" },
              { fecha: "27.11.26", dia: "Viernes", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "23.1%", eval: "🏆 RÉCORD 68 Platos ($996k caja • Labor 23.1%)", evalBadge: "badge-cost-good" },
              { fecha: "28.11.26", dia: "Sábado", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "20.6%", eval: "🏆 NUEVO RÉCORD 69 Platos ($1.114.7k caja • Labor 20.6%)", evalBadge: "badge-cost-good" },
              { fecha: "30.11.26", dia: "Lunes", fabio: "Maria: $ 60.000 (8h)", martha: "$ 30.000 (4h)", karen: "$ 50.000 (7h)", jeydy: "$ 90.000 (8h)", total: 230000, pct: "26.7%", eval: "🔥 Gran Cierre de Mes: 61 Platos ($860k caja • Labor 26.7%)", evalBadge: "badge-cost-good" }
            ],
            bannerNomina: `<strong>🏆 CIERRE HISTÓRICO DE NOVIEMBRE 2026 (23 Jornadas • 1.105 Platos • +$2.010.082 Netos Libres tras Fijos):</strong><br>La Semana 4 (22–30 Nov, 7 jornadas) cerró con <strong>436 platos servidos (62.3/día)</strong> y <strong>$6.531.650 en ventas</strong>, coronada por el récord del sábado 28 (<strong>69 platos / $1.114.700</strong>) y un gran cierre el lunes 30 (<strong>61 platos / $860.000 caja</strong>). El mes completo cerró con <strong>$16.676.658 en ventas</strong>, <strong>Food Cost de 39.2%</strong> ($6.543.717), <strong>Labor Cost de 31.0%</strong> ($5.165.000), <strong>+$3.815.382 de utilidad operativa (+22.9%)</strong> y <strong>+$2.010.082 COP de utilidad neta libre (+12.1%)</strong> después de pagar el 100% de costos fijos ($1.805.300).`
          }
        }
      },
      diciembre: {
        nombre: "Diciembre 2026",
        tipo: "Semana 1 en Curso (01–03 Dic 2026 • 3 Jornadas • 210 Platos)",
        semanas: {
          1: {
            nombreSemana: "Semana 1: 01 al 05 Diciembre (En Curso • 210 Platos • +$929k)",
            subtituloSemana: "Semana 1 de Diciembre de 2026 (Martes 01 al Sábado 05 de Diciembre • 3 Jornadas)",
            cierre: "03.12.2026 • 17:54 (3 Jornadas Auditadas)",
            resumenPlatos: "210 Almuerzos servidos en 3 jornadas operativas (Prom: 70.0 pl/día • +37 sobre meta de equilibrio)",
            superavitBadge: "Superávit Operativo Semanal: +$929.405 COP (+30.48%)",
            margenBrutoBadge: "Labor Cost: 23.61% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Notion: $4.990.000 COP",
            badgePico: "🔥 Récord Mié 02 Dic (74 pl • $1.104k) & Jue 03 Dic (64 pl • $872k)",
            cajaFisica: 2890000,
            bancosDigital: 2100000,
            liquidezTotal: 4990000,
            kpi: {
              ventas: 4750000,
              ventasSub: "331 almuerzos en 5 jornadas (Mar 01 – Sáb 05 Dic)",
              corrPlatos: 293,
              corrSub: "$3.728.000 COP en 293 Corrientazos (78.5% de ventas • prom. $12.724 c/u)",
              ejecPlatos: 38,
              ejecLabel: "Ejecutivos (7) & Especiales (31)",
              ejecValText: "38 Platos (7 Ejec + 31 Esp)",
              ejecSub: "$797.000 COP ($177k Ejecutivos + $620k Especiales) + $147k empaques + $78k adic/postres/café",
              foodCostPct: 39.11,
              foodCostSub: "$1.857.945 COP en compras de cocina ($1.690.5k) y bebidas ($167.4k)",
              laborCostPct: 24.84,
              laborCostSub: "$1.180.000 COP en 5 jornadas (Mar $230k + Mié $230k + Jue $260k + Vie $230k + Sáb $230k • Labor Cost 24.84%)",
              utilidad: 1256615,
              utilidadSub: "+26.46% utilidad operativa (tras compras y nómina 01–05 Dic; antes de fijos)",
              liquidez: 4990000,
              liquidezSub: "Efectivo ($2.890.000) + Transferencias ($2.100.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 4750000,
              efectivo: 2890000,
              transf: 2100000,
              corrVal: 3728000,
              corrPlatos: 293,
              ejecVal: 177000,
              ejecPlatos: 7,
              espVal: 620000,
              espPlatos: 31,
              empaques: 147000,
              ajustes: 78000,
              ajustesDetalle: "Adiciones ($60.000) + Postres ($15.000) + Café ($3.000) registrados en Notion",
              costoMateriaPrima: 1857945,
              foodCostPct: 39.11,
              alimentosCocina: 1690525,
              alimentosCocinaDetalle: "El Barcino ($881.455) + El Nevado ($390.600) + Aceite ($110.000) + Alsur ($87.900) + Popular ($78.400) + Ara ($75.270) + Farduss ($17.100) + Dollarcity ($14.000) + Calle ($14.000) + San Pedro ($11.300) + Fruvacol ($8.500) + Plátanos ($2.000)",
              bebidas: 167420,
              bebidasDetalle: "Pulpimorena Zumo de limón ($112.200) + Popular 6 kg panela ($28.720) + Agua ($23.000) + Ara bebida ($3.500)",
              utilidadBruta: 2892055,
              margenBrutoPct: 60.89,
              nomina: 1180000,
              laborCostPct: 24.84,
              nominaDetalle: "5 jornadas: Mar 01 ($230k) + Mié 02 ($230k) + Jue 03 ($260k) + Vie 04 ($230k) + Sáb 05 ($230k)",
              aseo: 158290,
              aseoDetalle: "Plásticos y Desechables ($112.250) + Ara aseo ($27.140) + Límpido y papel higiénico ($13.600) + Popular ($5.300)",
              extras: 297150,
              extrasDetalle: "Música en vivo Bairon ($150.000) + D&C Nidelar ($65.800) + Dollarcity menaje ($32.500) + Gasolina ($30.000) + Balada y pilas ($11.000) + Popular ($7.850)",
              utilidadNeta: 1256615,
              margenNetoPct: 26.46
            },
            ventasDiarias: [
              { fecha: "01.12.26", dia: "Martes", corr: 59, vCorr: 750000, ejec: 3, vEjec: 76000, esp: 10, vEsp: 200000, emp: 32000, adic: 15500, efec: 591000, transf: 546000, total: 1073500, platos: 72, mix: "59 Corr + 3 Ejec + 10 Esp (Arranque Récord)", mixBadge: "badge-good" },
              { fecha: "02.12.26", dia: "Miércoles", corr: 61, vCorr: 776000, ejec: 3, vEjec: 76000, esp: 10, vEsp: 200000, emp: 34000, adic: 18000, efec: 627000, transf: 612000, total: 1104000, platos: 74, mix: "61 Corr + 3 Ejec + 10 Esp (Nuevo Récord)", mixBadge: "badge-good" },
              { fecha: "03.12.26", dia: "Jueves", corr: 63, vCorr: 821000, ejec: 0, vEjec: 0, esp: 1, vEsp: 20000, emp: 20000, adic: 11000, efec: 572000, transf: 288000, total: 872000, platos: 64, mix: "63 Corr + 1 Esp", mixBadge: "badge-good" },
              { fecha: "04.12.26", dia: "Viernes", corr: 67, vCorr: 809000, ejec: 1, vEjec: 25000, esp: 4, vEsp: 80000, emp: 31000, adic: 4500, efec: 611000, transf: 364000, total: 949500, platos: 72, mix: "67 Corr + 1 Ejec + 4 Esp", mixBadge: "badge-good" },
              { fecha: "05.12.26", dia: "Sábado", corr: 43, vCorr: 572000, ejec: 0, vEjec: 0, esp: 6, vEsp: 120000, emp: 30000, adic: 29000, efec: 489000, transf: 290000, total: 751000, platos: 49, mix: "43 Corr + 6 Esp", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "01.12.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 156500, dest: "Cocina" },
              { fecha: "01.12.26", cat: "Cocina", desc: "Mercado", prov: "El Nevado", pago: "Transferencia", val: 182700, dest: "Cocina" },
              { fecha: "01.12.26", cat: "Cocina", desc: "Huevos", prov: "Ara", pago: "Transferencia", val: 14500, dest: "Cocina" },
              { fecha: "01.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Transferencia", val: 6000, dest: "Cocina" },
              { fecha: "01.12.26", cat: "Bebidas", desc: "6 kg de panela", prov: "Popular", pago: "Transferencia", val: 28720, dest: "Bebidas" },
              { fecha: "01.12.26", cat: "Extras", desc: "Cubiertos y vasos (Menaje)", prov: "D&C Nidelar", pago: "Efectivo", val: 65800, dest: "Extras" },
              { fecha: "01.12.26", cat: "Aseo", desc: "Kit de cubiertos", prov: "Plásticos y Desechables", pago: "Efectivo", val: 33750, dest: "Aseo" },
              { fecha: "01.12.26", cat: "Aseo", desc: "Límpido y papel higiénico", prov: "Varios", pago: "Transferencia", val: 13600, dest: "Aseo" },
              { fecha: "01.12.26", cat: "Extras", desc: "Balada y pilas", prov: "Varios", pago: "Transferencia", val: 11000, dest: "Extras" },
              { fecha: "01.12.26", cat: "Extras", desc: "Gasolina", prov: "Estación de Servicio", pago: "Transferencia", val: 30000, dest: "Extras" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 161300, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Guantes, sal y yuca", prov: "Popular", pago: "Transferencia", val: 25600, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Recarga de aceite", prov: "Aceite", pago: "Transferencia", val: 110000, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Bebidas", desc: "Zumo de limón", prov: "Pulpimorena", pago: "Transferencia", val: 45000, dest: "Bebidas" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Crema de avellanas Nutella 140g", prov: "Dollarcity", pago: "Transferencia", val: 14000, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Extras", desc: "Jarra con tapa ($10k), 3 peladores ($12k), 3 organizadores ($10k) y bolsa ($500)", prov: "Dollarcity", pago: "Transferencia", val: 32500, dest: "Extras" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 8000, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Huevos ($14.490), maíz trilla ($1.390), leche ($3.090) + donación ($40)", prov: "Ara", pago: "Efectivo", val: 19010, dest: "Cocina" },
              { fecha: "02.12.26", cat: "Aseo", desc: "Detergente ($10.850) y toalla de papel ($5.290)", prov: "Ara", pago: "Efectivo", val: 16140, dest: "Aseo" },
              { fecha: "02.12.26", cat: "Bebidas", desc: "Bebida", prov: "Ara", pago: "Efectivo", val: 3500, dest: "Bebidas" },
              { fecha: "02.12.26", cat: "Cocina", desc: "Francesa, chorizo y maíz tierno", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 47800, dest: "Cocina" },
              { fecha: "03.12.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 237000, dest: "Cocina" },
              { fecha: "03.12.26", cat: "Cocina", desc: "3 cereales ($6.800), maíz trillado ($2.000) y leche ($2.500)", prov: "Supermercado San Pedro", pago: "Transferencia", val: 11300, dest: "Cocina" },
              { fecha: "03.12.26", cat: "Bebidas", desc: "20 litros", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "03.12.26", cat: "Aseo", desc: "Lavaloza", prov: "Ara", pago: "Transferencia", val: 8000, dest: "Aseo" },
              { fecha: "03.12.26", cat: "Cocina", desc: "Carnes", prov: "El Barcino", pago: "Transferencia", val: 16875, dest: "Cocina" },
              { fecha: "03.12.26", cat: "Aseo", desc: "3 Cont 16 ($37.5k), 4 Porta Cubiertos Bio ($16k), 2 Bolsa 10kg ($13k), 2 Bolsa 2kg ($6k) + Domicilio ($6k)", prov: "Plásticos y Desechables", pago: "Transferencia", val: 78500, dest: "Aseo" },
              { fecha: "03.12.26", cat: "Bebidas", desc: "58 L", prov: "Agua", pago: "Efectivo", val: 17000, dest: "Bebidas" },
              { fecha: "04.12.26", cat: "Cocina", desc: "Carnes (Nu ••2056 Bre-B)", prov: "El Barcino", pago: "Transferencia", val: 109750, dest: "Cocina" },
              { fecha: "04.12.26", cat: "Cocina", desc: "Plátanos (compró Jeydy)", prov: "Varios", pago: "Efectivo", val: 2000, dest: "Cocina" },
              { fecha: "04.12.26", cat: "Aseo", desc: "Papel higiénico (2 rollos)", prov: "Ara", pago: "Efectivo", val: 3000, dest: "Aseo" },
              { fecha: "04.12.26", cat: "Extras", desc: "Música en vivo (Bairon Martínez)", prov: "Bairon Martínez", pago: "Transferencia", val: 150000, dest: "Extras" },
              { fecha: "04.12.26", cat: "Cocina", desc: "4 Pasta Comarrico ($7k), Leche ($3.7k) y 30 Huevos ($14.45k)", prov: "Popular", pago: "Transferencia", val: 25150, dest: "Cocina" },
              { fecha: "04.12.26", cat: "Aseo", desc: "Limpia piso Lavanda 960ml", prov: "Popular", pago: "Transferencia", val: 2850, dest: "Aseo" },
              { fecha: "04.12.26", cat: "Extras", desc: "Crema dental Colgate 75ml (Factura Popular $35.850)", prov: "Popular", pago: "Transferencia", val: 7850, dest: "Extras" },
              { fecha: "04.12.26", cat: "Cocina", desc: "Crema leche 900g ($17.9k), Mostaza 1kg ($6.5k), Mayonesa 1kg ($11.7k) + Domicilio ($4k)", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 40100, dest: "Cocina" },
              { fecha: "05.12.26", cat: "Cocina", desc: "Plátanos maduros", prov: "Fruvacol", pago: "Transferencia", val: 8500, dest: "Cocina" },
              { fecha: "05.12.26", cat: "Cocina", desc: "Fact. PUVE 16144: Pecho 2.02kg, Pechuga 2.69kg, Pernil 4.05kg, Hueso 1.59kg, Cerdo 3.75kg (Crédito vence 13/12)", prov: "El Barcino", pago: "Crédito", val: 200030, dest: "Cocina" },
              { fecha: "05.12.26", cat: "Cocina", desc: "Fact. BFVE-36215: 2 Batavia ($5.8k) y Panela 2kg ($11.3k)", prov: "Farduss", pago: "Efectivo", val: 17100, dest: "Cocina" },
              { fecha: "05.12.26", cat: "Cocina", desc: "Fact. J14A414987: Sal Refisal, 3 Harinas, 2 Color El Rey y Cacerola 16cm", prov: "Ara", pago: "Transferencia", val: 41760, dest: "Cocina" },
              { fecha: "06.12.26", cat: "Bebidas", desc: "6 L de zumo de limón", prov: "Pulpimorena", pago: "Transferencia", val: 67200, dest: "Bebidas" },
              { fecha: "06.12.26", cat: "Cocina", desc: "Recibo 0545: Mercado fruver, papas, verduras y 6kg panela", prov: "El Nevado", pago: "Efectivo", val: 185700, dest: "Cocina" },
              { fecha: "06.12.26", cat: "Cocina", desc: "Recibo 0546: Tomate rojo/grande ($12.2k) + Acarreo ($10k)", prov: "El Nevado", pago: "Efectivo", val: 22200, dest: "Cocina" },
              { fecha: "06.12.26", cat: "Cocina", desc: "Fact. GW315169: 5 Macarrón ($8.75k), 4 Fríjol Nima ($15.8k), 2 Maíz peto ($3.1k)", prov: "Mercado Superior", pago: "Transferencia", val: 27650, dest: "Cocina" },
              { fecha: "06.12.26", cat: "Aseo", desc: "Fact. GW315169: Desengrasante Superb 500ml", prov: "Mercado Superior", pago: "Transferencia", val: 2450, dest: "Aseo" }
            ],
            nominaDiaria: [
              { fecha: "01.12.26", dia: "Martes", equipo: "Turno completo Diciembre (Jeydy $90k, María $60k, Karen $50k, Martha $30k)", total: 230000 },
              { fecha: "02.12.26", dia: "Miércoles", equipo: "Jeydy ($90k), María ($60k), Karen ($50k), Martha ($30k)", total: 230000 },
              { fecha: "03.12.26", dia: "Jueves", equipo: "Jeydy ($90k), María ($60k), Karen ($50k), Martha ($30k), Santiago ($30k)", total: 260000 },
              { fecha: "04.12.26", dia: "Viernes", equipo: "Jeydy ($90k), María ($60k), Santiago ($50k), Martha ($30k)", total: 230000 },
              { fecha: "05.12.26", dia: "Sábado", equipo: "Jeydy ($90k), María ($60k), Karen ($50k), Martha ($30k)", total: 230000 }
            ],
            bannerNomina: `<strong>🔥 SEMANA 1 DICIEMBRE (01–05 Dic • 5 Jornadas • 331 Platos • $4.750.000 Ventas):</strong><br>Acumulado 5 días: <strong>Food Cost 31.86%</strong> ($1.513.435), <strong>Labor Cost 24.84%</strong> ($1.180.000), Aseo ($155.840), Extras ($297.150) → <strong>Utilidad operativa +$1.603.575 COP (+33.76%)</strong>.`
          },
          2: {
            nombreSemana: "Semana 2: 07 al 13 Diciembre (Cerrada • 285 Platos • +$1.224k)",
            subtituloSemana: "Semana 2 de Diciembre de 2026 (Lunes 07 al Sábado 12 de Diciembre • 5 Jornadas)",
            cierre: "13.12.2026 • 22:11 (Semana 2 Cerrada — Notion 100% sincronizado)",
            resumenPlatos: "285 Almuerzos servidos en 5 jornadas (Prom: 57.0 pl/día)",
            superavitBadge: "Superávit Operativo Sem 2: +$1.223.855 COP (+28.73%)",
            margenBrutoBadge: "Labor Cost: 27.00% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Sem 2: $4.334.000 COP",
            badgePico: "🔥 Sáb 12 Dic • 78 Platos ($1.142.5k) | Jue 10 • 50 Platos ($815.5k)",
            cajaFisica: 2178000,
            bancosDigital: 2156000,
            liquidezTotal: 4334000,
            kpi: {
              ventas: 4260000,
              ventasSub: "285 almuerzos en 5 jornadas (Lun 07 – Sáb 12 Dic)",
              corrPlatos: 228,
              corrSub: "$2.954.000 COP en 228 Corrientazos (69.3% de ventas • prom. $12.956 c/u)",
              ejecPlatos: 57,
              ejecLabel: "Ejecutivos (2) & Especiales (55)",
              ejecValText: "57 Platos (2 Ejec + 55 Esp)",
              ejecSub: "$1.073.000 COP ($57k Ejec + $1.016k Esp) + $167k empaques + $66k adic/postres/café",
              foodCostPct: 31.54,
              foodCostSub: "$1.343.715 COP en compras de cocina ($1.271.0k) y bebidas ($72.8k)",
              laborCostPct: 27.00,
              laborCostSub: "$1.150.000 COP en 5 jornadas (Lun–Sáb $230k/día • Labor Cost 27.00%)",
              utilidad: 1223855,
              utilidadSub: "+28.73% utilidad operativa (cierre Sem 2: compras, ventas y nómina 07–13 Dic; antes de fijos)",
              liquidez: 4334000,
              liquidezSub: "Efectivo ($2.178.000) + Transferencias ($2.156.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 4260000,
              efectivo: 2178000,
              transf: 2156000,
              corrVal: 2954000,
              corrPlatos: 228,
              ejecVal: 57000,
              ejecPlatos: 2,
              espVal: 1016000,
              espPlatos: 55,
              empaques: 167000,
              ajustes: 66000,
              ajustesDetalle: "Adiciones ($48.000) + Postres ($13.500) + Café ($4.500) registrados en Notion",
              costoMateriaPrima: 1343715,
              foodCostPct: 31.54,
              alimentosCocina: 1270965,
              alimentosCocinaDetalle: "El Barcino ($734.505) + El Nevado ($134.900) + Ara ($108.630) + Alsur ($108.200) + Popular ($101.450) + Farduss ($45.330) + Calle ($29.300) + D1 ($6.050) + San Pedro ($2.600)",
              bebidas: 72750,
              bebidasDetalle: "Agua 20L x4 + 18L x1 ($29.000) + Panela 2 kg + 6 kg ($38.750) + Hielo ($5.000)",
              utilidadBruta: 2916285,
              margenBrutoPct: 68.46,
              nomina: 1150000,
              laborCostPct: 27.00,
              nominaDetalle: "5 jornadas: Lun 07 ($230k) + Mié 09 ($230k) + Jue 10 ($230k) + Vie 11 ($230k) + Sáb 12 ($230k)",
              aseo: 246300,
              aseoDetalle: "Plásticos y Desechables ($137.400: 100 J1 + 2 paq Soperas + pedido 12 Dic) + Henryplast ($50.000: 3 contenedores + 2 cintas) + Popular ($36.650: Jabón Rey x3, Esponja, Aluminio, Papel higiénico x4, Katori) + Ara ($15.900: 2x Lavaloza 1000g) + D1 ($6.350: Limpiador lavanda)",
              extras: 296130,
              extrasDetalle: "Éxito Regalo navideño ($99.980) + CopyAndes Pendón ($40.000) + Meta Publicidad Reel ($37.500) + Gasolina ($30.000) + Cigarrería La Rosa ($29.900) + Frupys Mini Chocolatísimo ($26.400) + Taxi ($17.800) + Henryplast Polisombra ($7.500) + Velas Ara ($5.000) + Popular Chokis ($2.050)",
              utilidadNeta: 1223855,
              margenNetoPct: 28.73
            },
            ventasDiarias: [
              { fecha: "07.12.26", dia: "Lunes", corr: 45, vCorr: 584000, ejec: 0, vEjec: 0, esp: 10, vEsp: 100000, emp: 38000, adic: 7500, efec: 347000, transf: 405000, total: 729500, platos: 55, mix: "45 Corr + 10 Esp", mixBadge: "badge-good" },
              { fecha: "09.12.26", dia: "Miércoles", corr: 46, vCorr: 598000, ejec: 1, vEjec: 25000, esp: 6, vEsp: 120000, emp: 44000, adic: 10000, efec: 427000, transf: 370000, total: 797000, platos: 53, mix: "46 Corr + 1 Ejec + 6 Esp", mixBadge: "badge-good" },
              { fecha: "10.12.26", dia: "Jueves", corr: 36, vCorr: 483000, ejec: 0, vEjec: 0, esp: 14, vEsp: 296000, emp: 32000, adic: 4500, efec: 299000, transf: 507000, total: 815500, platos: 50, mix: "36 Corr + 14 Esp", mixBadge: "badge-good" },
              { fecha: "11.12.26", dia: "Viernes", corr: 37, vCorr: 472000, ejec: 1, vEjec: 32000, esp: 11, vEsp: 220000, emp: 23000, adic: 28500, efec: 418000, transf: 394000, total: 775500, platos: 49, mix: "37 Corr + 1 Ejec + 11 Esp", mixBadge: "badge-good" },
              { fecha: "12.12.26", dia: "Sábado", corr: 64, vCorr: 817000, ejec: 0, vEjec: 0, esp: 14, vEsp: 280000, emp: 30000, adic: 15500, efec: 687000, transf: 480000, total: 1142500, platos: 78, mix: "64 Corr + 14 Esp (Nuevo Récord)", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "07.12.26", cat: "Cocina", desc: "TIC 1697: Milanesa 1.12kg ($29.12k), Pernil 3.7kg ($37k), Cerdo 1.08kg ($17.28k)", prov: "El Barcino", pago: "Crédito", val: 83400, dest: "Cocina" },
              { fecha: "07.12.26", cat: "Extras", desc: "Taxi / Transporte", prov: "Transporte", pago: "Efectivo", val: 7800, dest: "Extras" },
              { fecha: "07.12.26", cat: "Aseo", desc: "50 Empaques J1", prov: "Plásticos y Desechables", pago: "Transferencia", val: 25000, dest: "Aseo" },
              { fecha: "07.12.26", cat: "Cocina", desc: "Zanahoria y apio", prov: "Popular", pago: "Transferencia", val: 9300, dest: "Cocina" },
              { fecha: "07.12.26", cat: "Cocina", desc: "Fact. FELC3990: Salsa BBQ 1kg ($7.7k), Salsa Tomate 1kg ($9.5k), Miga pan 500g ($3.8k) + Dom ($4k)", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 25000, dest: "Cocina" },
              { fecha: "07.12.26", cat: "Cocina", desc: "Naranjas", prov: "Ara", pago: "Transferencia", val: 10000, dest: "Cocina" },
              { fecha: "07.12.26", cat: "Extras", desc: "Velas (Día de Velitas)", prov: "Ara", pago: "Efectivo", val: 5000, dest: "Extras" },
              { fecha: "07.12.26", cat: "Extras", desc: "Gasolina", prov: "Estación de Servicio", pago: "Transferencia", val: 30000, dest: "Extras" },
              { fecha: "09.12.26", cat: "Cocina", desc: "Sobrebarriga 2.16kg ($56.16k), Pernil 4.03kg ($40.3k), Hueso cerdo 1.52kg ($2.28k), Tocino 1.095kg ($13.14k), Cerdo 2.98kg ($47.68k) (Crédito vence 17/12)", prov: "El Barcino", pago: "Crédito", val: 159560, dest: "Cocina" },
              { fecha: "09.12.26", cat: "Cocina", desc: "Fact. J14B285366: Cubeta huevos Tipo A x30", prov: "Ara", pago: "Transferencia", val: 14490, dest: "Cocina" },
              { fecha: "09.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "09.12.26", cat: "Extras", desc: "Publicidad Reel (Tarjeta)", prov: "Meta", pago: "Transferencia", val: 37500, dest: "Marketing" },
              { fecha: "09.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "09.12.26", cat: "Extras", desc: "Fact. C14-29993: 2x Mentas Chao Fresa ($16.6k) + Crema Nutella 140g ($13.3k)", prov: "Cigarrería La Rosa", pago: "Transferencia", val: 29900, dest: "Extras" },
              { fecha: "09.12.26", cat: "Aseo", desc: "Fact. J14A416583: Lavaloza 1000g+", prov: "Ara", pago: "Efectivo", val: 7950, dest: "Aseo" },
              { fecha: "09.12.26", cat: "Cocina", desc: "2 Arepas", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "09.12.26", cat: "Bebidas", desc: "Botellón de agua 20L (#2)", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "09.12.26", cat: "Aseo", desc: "50 Empaques J1 + 2 paq. Soperas Icopor 16onz", prov: "Plásticos y Desechables", pago: "Transferencia", val: 56000, dest: "Aseo" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Fact. 6FVE-32045: Cilantro ($1.4k), Papa criolla 0.5kg ($3.38k), Zanahoria 1.13kg ($2.15k)", prov: "Farduss", pago: "Efectivo", val: 6931, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Cocina", desc: "2 plátanos maduros + 2 plátanos verdes", prov: "Calle", pago: "Efectivo", val: 4300, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Carnes (Nu ••2056 Bre-B)", prov: "El Barcino", pago: "Transferencia", val: 226275, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 8000, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Batavia", prov: "Supermercado San Pedro", pago: "Efectivo", val: 2600, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Bebidas", desc: "Hielo", prov: "Varios", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Huevos", prov: "Ara", pago: "Efectivo", val: 15000, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "10.12.26", cat: "Bebidas", desc: "Botellón de agua 20L (#2)", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "10.12.26", cat: "Bebidas", desc: "Botellón de agua 18L (#3)", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Fact. J14A417378: 4x Arroz Florhuila", prov: "Ara", pago: "Transferencia", val: 8760, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Cocina", desc: "Fact. HD34381: Lenteja 460g ($2.0k) + Color Cocinerito 100g ($2.25k)", prov: "Popular", pago: "Transferencia", val: 4250, dest: "Cocina" },
              { fecha: "10.12.26", cat: "Aseo", desc: "Fact. HD34381: Insecticida Katori 240ml", prov: "Popular", pago: "Transferencia", val: 7150, dest: "Aseo" },
              { fecha: "10.12.26", cat: "Extras", desc: "Fact. HD34381: Chokis Frito Lay 19g", prov: "Popular", pago: "Transferencia", val: 2050, dest: "Extras" },
              { fecha: "11.12.26", cat: "Cocina", desc: "Tocino carnudo 0.61kg ($7.32k), Pulpa cerdo 2.11kg ($33.76k), Pernil 3.91kg ($39.1k) (Crédito vence 19/12)", prov: "El Barcino", pago: "Crédito", val: 80180, dest: "Cocina" },
              { fecha: "11.12.26", cat: "Cocina", desc: "Fact. 6FVE-32396: Carne ubre 2.14kg ($25.89k) + Fríjol Nima 460g ($4.2k)", prov: "Farduss", pago: "Transferencia", val: 30094, dest: "Cocina" },
              { fecha: "11.12.26", cat: "Cocina", desc: "Recibo 0594: Mercado fruver, papas, plátanos, verduras y aguacate", prov: "El Nevado", pago: "Efectivo", val: 112900, dest: "Cocina" },
              { fecha: "11.12.26", cat: "Cocina", desc: "Fact. FELC-4065: 1x Chorizo ($17.9k), Crema leche 900g ($17.9k), Papa francesa 2.5kg ($16.5k), Mayonesa ($11.7k), BBQ ($7.7k), Mostaza ($6.5k) + Dom ($5k)", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 83200, dest: "Cocina" },
              { fecha: "11.12.26", cat: "Bebidas", desc: "Fact. HD35710: Panela natural cuadrada 2000g (2kg)", prov: "Popular", pago: "Transferencia", val: 11750, dest: "Bebidas" },
              { fecha: "11.12.26", cat: "Aseo", desc: "Fact. HD35710: Papel higiénico Scott x4 rollos", prov: "Popular", pago: "Transferencia", val: 9000, dest: "Aseo" },
              { fecha: "11.12.26", cat: "Extras", desc: "Fact. UP2727737: 3x Camiseta Manga C (Regalo navideño)", prov: "Éxito", pago: "Transferencia", val: 99980, dest: "Extras" },
              { fecha: "12.12.26", cat: "Cocina", desc: "Costilla cerdo 2.1kg ($37.8k), Pulpa cerdo 2.11kg ($33.76k), Milanesa 1.53kg ($39.78k), Hueso rojo 1.64kg ($8.2k), Pernil 6.555kg ($65.55k) (Crédito vence 20/12)", prov: "El Barcino", pago: "Crédito", val: 185090, dest: "Cocina" },
              { fecha: "12.12.26", cat: "Cocina", desc: "Bolsa de leche", prov: "Ara", pago: "Transferencia", val: 3150, dest: "Cocina" },
              { fecha: "12.12.26", cat: "Aseo", desc: "Fact. J14A417900: Lavaloza 1000g+", prov: "Ara", pago: "Transferencia", val: 7950, dest: "Aseo" },
              { fecha: "12.12.26", cat: "Cocina", desc: "Fact. J14A417900: 2x Crema de champiñones", prov: "Ara", pago: "Transferencia", val: 3100, dest: "Cocina" },
              { fecha: "12.12.26", cat: "Aseo", desc: "Empaques y desechables (Nu Bre-B Irma Charry Andrade)", prov: "Plásticos y Desechables", pago: "Transferencia", val: 56400, dest: "Aseo" },
              { fecha: "12.12.26", cat: "Extras", desc: "Pendón publicitario", prov: "CopyAndes", pago: "Transferencia", val: 40000, dest: "Marketing" },
              { fecha: "12.12.26", cat: "Extras", desc: "Taxi / Transporte", prov: "Transporte", pago: "Efectivo", val: 10000, dest: "Extras" },
              { fecha: "12.12.26", cat: "Aseo", desc: "Fact. HD36772: Jabón Rey x3 ($10.05k), Esponja Inox x2 ($6.25k), Papel Aluminio 16m ($3.95k), Bolsa ($250)", prov: "Popular", pago: "Transferencia", val: 20500, dest: "Aseo" },
              { fecha: "12.12.26", cat: "Cocina", desc: "Fact. HD36772: 10x Fríjol Nima ($39.5k), 13x Pastas ($27.15k), 3x Lenteja ($5.4k), 3x Arveja ($4.35k), 2x Sal ($5.7k), Azúcar ($3.65k), Garbanzo ($2.15k)", prov: "Popular", pago: "Transferencia", val: 87900, dest: "Cocina" },
              { fecha: "12.12.26", cat: "Cocina", desc: "Fact. J14A418148: Arroz Florhuila x25 ($49.75k) + 2x Harina Haz de Oros 500g ($4.38k)", prov: "Ara", pago: "Transferencia", val: 54130, dest: "Cocina" },
              { fecha: "13.12.26", cat: "Cocina", desc: "Recibo 204589: Paquetes / fruver", prov: "El Nevado", pago: "Efectivo", val: 22000, dest: "Cocina" },
              { fecha: "13.12.26", cat: "Bebidas", desc: "6 kg de panela", prov: "Memo", pago: "Efectivo", val: 27000, dest: "Bebidas" },
              { fecha: "13.12.26", cat: "Cocina", desc: "2 aguacates", prov: "Calle", pago: "Efectivo", val: 7000, dest: "Cocina" },
              { fecha: "13.12.26", cat: "Cocina", desc: "Fact. 8FVE-37177: 2x Batavia ($5.5k) + Naranja común 0.825kg ($2.805k)", prov: "Farduss", pago: "Efectivo", val: 8305, dest: "Cocina" },
              { fecha: "13.12.26", cat: "Aseo", desc: "3 contenedores ($42k) + 2 cintas ($8k)", prov: "Henryplast", pago: "Efectivo", val: 50000, dest: "Aseo" },
              { fecha: "13.12.26", cat: "Extras", desc: "1 metro polisombra", prov: "Henryplast", pago: "Efectivo", val: 7500, dest: "Extras" },
              { fecha: "13.12.26", cat: "Extras", desc: "Fact. PDOM 200158: Mini Chocolatísimo + Empaque", prov: "Frupys", pago: "Efectivo", val: 26400, dest: "Extras" },
              { fecha: "13.12.26", cat: "Aseo", desc: "Fact. H5Y3176958: Limpiador lavanda", prov: "D1", pago: "Efectivo", val: 6350, dest: "Aseo" },
              { fecha: "13.12.26", cat: "Cocina", desc: "Fact. H5Y3176958: 2x Crema de pollo ($3.2k) + 3x Color especia ($2.85k)", prov: "D1", pago: "Efectivo", val: 6050, dest: "Cocina" }
            ],
            nominaDiaria: [
              { fecha: "07.12.26", dia: "Lunes", equipo: "Jeydy ($90k), María ($60k), Karen ($50k), Martha ($30k)", total: 230000 },
              { fecha: "09.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "10.12.26", dia: "Jueves", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h)", total: 230000 },
              { fecha: "11.12.26", dia: "Viernes", equipo: "Fabio ($90k, 8h), Jeydy ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "12.12.26", dia: "Sábado", equipo: "María ($90k, 8h), Jeydy ($60k, 8h), Camila ($50k, 4h), Martha ($30k, 8h)", total: 230000 }
            ],
            bannerNomina: `<strong>🔥 SEMANA 2 DICIEMBRE CERRADA (07–13 Dic • 5 Jornadas • 285 Platos • $4.260.000 Ventas):</strong><br>Food Cost 31.54% ($1.343.715), Labor Cost 27.00% ($1.150.000), Aseo ($246.300), Extras ($296.130) → <strong>Utilidad operativa +$1.223.855 COP (+28.73%)</strong>.`
          },
          3: {
            nombreSemana: "Semana 3: 14 al 19 Diciembre (Cierre Completo • 412 Platos • +$2.27M)",
            subtituloSemana: "Semana 3 de Diciembre de 2026 (Lunes 14 al Sábado 19 de Diciembre • 6 Jornadas)",
            cierre: "19.12.2026 • 22:05 (Cierre Completo Semana 3: Lun 14 – Sáb 19 Ventas, Dinero, Nómina y Compras)",
            resumenPlatos: "412 Almuerzos servidos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
            superavitBadge: "Superávit Operativo Sem 3: +$2.273.464 COP (+38.12%)",
            margenBrutoBadge: "Labor Cost: 25.65% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Sem 3: $6.203.250 COP",
            badgePico: "Vie 18 Dic • 80 Platos ($1.164.5k)",
            cajaFisica: 4063250,
            bancosDigital: 2140000,
            liquidezTotal: 6203250,
            kpi: {
              ventas: 5964500,
              ventasSub: "412 almuerzos en 6 jornadas (Lun 14 – Sáb 19 Dic)",
              corrPlatos: 350,
              corrSub: "$4.452.500 COP en 350 Corrientazos (74.6% de ventas • prom. $12.721 c/u)",
              ejecPlatos: 62,
              ejecLabel: "Ejecutivos (8) & Especiales (54)",
              ejecValText: "62 Platos (8 Ejec + 54 Esp)",
              ejecSub: "$1.284.000 COP ($204k Ejec + $1.080k Esp) + $131k empaques + $97k adic/postres/café",
              foodCostPct: 30.98,
              foodCostSub: "$1.847.846 COP en compras de cocina ($1.733.3k) y bebidas ($114.5k)",
              laborCostPct: 25.65,
              laborCostSub: "$1.530.000 COP en 6 jornadas (Lun–Sáb; Mar $230k, resto $260k)",
              utilidad: 2273464,
              utilidadSub: "+38.12% utilidad operativa (tras compras, ventas y nómina Lun–Sáb; antes de fijos)",
              liquidez: 6203250,
              liquidezSub: "Efectivo ($4.063.250) + Transferencias ($2.140.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 5964500,
              efectivo: 4063250,
              transf: 2140000,
              corrVal: 4452500,
              corrPlatos: 350,
              ejecVal: 204000,
              ejecPlatos: 8,
              espVal: 1080000,
              espPlatos: 54,
              empaques: 131000,
              ajustes: 97000,
              ajustesDetalle: "Adiciones ($58.000) + Postres ($18.000) + Café Neto ($15.000) + Bolsa Café ($6.000) registrados en Notion",
              costoMateriaPrima: 1847846,
              foodCostPct: 30.98,
              alimentosCocina: 1733346,
              alimentosCocinaDetalle: "Lun 14 ($268.2k) + Mar 15 ($380.8k) + Mié 16 ($212.1k) + Jue 17 ($377.4k) + Vie 18: El Barcino ($252.6k), Popular ($43k) + Sáb 19: El Barcino ($185.5k), Calle ($11.3k), Farduss ($2.6k)",
              bebidas: 114500,
              bebidasDetalle: "Agua Lun–Vie ($50k) + Pulpimorena 5L limón ($59.5k) + Sáb 19 Hielo ($5k)",
              utilidadBruta: 4116654,
              margenBrutoPct: 69.02,
              nomina: 1530000,
              laborCostPct: 25.65,
              nominaDetalle: "6 jornadas: Lun 14 ($260k) + Mar 15 ($230k) + Mié 16 ($260k) + Jue 17 ($260k) + Vie 18 ($260k) + Sáb 19 ($260k)",
              aseo: 189990,
              aseoDetalle: "Mié 16 Ara ($10.400) + Jue 17 Plásticos ($94.600) + Vie 18 Popular guantes ($7.790) + Sáb 19 Plásticos ($77.200)",
              extras: 123200,
              extrasDetalle: "Chantel ($10k) + Dollarcity ($56.5k) + Gasolina ($10k) + La Rosa Mentas ($16.6k) + Encendedor ($12k) + Vie 18 Natilla ($8k), Popular delantal ($10.1k)",
              utilidadNeta: 2273464,
              margenNetoPct: 38.12
            },
            ventasDiarias: [
              { fecha: "14.12.26", dia: "Lunes", corr: 57, vCorr: 721500, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 6000, adic: 33000, efec: 665500, transf: 287000, total: 925500, platos: 65, mix: "57 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" },
              { fecha: "15.12.26", dia: "Martes", corr: 59, vCorr: 753000, ejec: 0, vEjec: 0, esp: 5, vEsp: 100000, emp: 19000, adic: 18000, efec: 556650, transf: 351000, total: 890000, platos: 64, mix: "59 Corr + 5 Esp", mixBadge: "badge-good" },
              { fecha: "16.12.26", dia: "Miércoles", corr: 55, vCorr: 698000, ejec: 3, vEjec: 76000, esp: 14, vEsp: 280000, emp: 26000, adic: 5500, efec: 662000, transf: 490000, total: 1085500, platos: 72, mix: "55 Corr + 3 Ejec + 14 Esp", mixBadge: "badge-good" },
              { fecha: "17.12.26", dia: "Jueves", corr: 61, vCorr: 777000, ejec: 1, vEjec: 26000, esp: 9, vEsp: 180000, emp: 40000, adic: 4500, efec: 712100, transf: 395000, total: 1027500, platos: 71, mix: "61 Corr + 1 Ejec + 9 Esp", mixBadge: "badge-good" },
              { fecha: "18.12.26", dia: "Viernes", corr: 66, vCorr: 842000, ejec: 2, vEjec: 52000, esp: 12, vEsp: 240000, emp: 18000, adic: 12500, efec: 807000, transf: 383000, total: 1164500, platos: 80, mix: "66 Corr + 2 Ejec + 12 Esp", mixBadge: "badge-good" },
              { fecha: "19.12.26", dia: "Sábado", corr: 52, vCorr: 661000, ejec: 1, vEjec: 25000, esp: 7, vEsp: 140000, emp: 22000, adic: 23500, efec: 660000, transf: 234000, total: 871500, platos: 60, mix: "52 Corr + 1 Ejec + 7 Esp", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "14.12.26", cat: "Cocina", desc: "Fact. PUVE16544: Pulpa cerdo 3.255kg ($52.08k), Lomo ancho 2.05kg ($86.1k), Pecho 1.495kg ($38.87k), Pernil 3.46kg ($34.6k), Molida 1.005kg ($22.11k), Tocino 1.15kg ($13.8k), Hueso rojo 1.72kg ($8.6k)", prov: "El Barcino", pago: "Crédito", val: 256160, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Cocina", desc: "10 plátanos verdes + 2 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 12000, dest: "Cocina" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Bebidas", desc: "Botellón de agua 18.9L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "14.12.26", cat: "Extras", desc: "Torta", prov: "Chantel", pago: "Efectivo", val: 10000, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363054: Soporte acero inox ($7k), Cesta organizadora ($7k), Limpiavidrios ventosa ($6k), Pegamento gel ($4k), Bolsa ($500) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 24500, dest: "Extras" },
              { fecha: "14.12.26", cat: "Extras", desc: "Fact. F8R1-1363109: Tablero espuma borrado en seco ($16k) — Mastercard **7131", prov: "Dollarcity", pago: "Transferencia", val: 16000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Hueso rojo 2.09kg ($10.45k), Pierna pernil 6.99kg ($69.9k), Pulpa cerdo 3.14kg ($50.24k)", prov: "El Barcino", pago: "Crédito", val: 130590, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "5 libras de mollejas ($31.000 + $124 4x1000 — Nu Bre-B)", prov: "Che Criollo", pago: "Transferencia", val: 31124, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. 6FVE-33176: 5 Batavias ($13.75k), Guineo ($3.93k), Yuca ($4.245k), Zanahoria ($4.75k), Bolsa ($450)", prov: "Farduss", pago: "Transferencia", val: 27125, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Recibo 0635: Mercado verduras y papa ($167.460) + Acarreo ($10.000)", prov: "El Nevado", pago: "Efectivo", val: 177460, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "15.12.26", cat: "Extras", desc: "Gasolina (Tarjeta)", prov: "Estación de Servicio", pago: "Transferencia", val: 10000, dest: "Extras" },
              { fecha: "15.12.26", cat: "Cocina", desc: "Fact. J14B287902: 1 cubeta de huevos Tipo A (solo 1 de 2 en factura)", prov: "Ara", pago: "Efectivo", val: 14490, dest: "Cocina" },
              { fecha: "15.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. J14A419471: Leche entera 900ml ($3.150)", prov: "Ara", pago: "Transferencia", val: 3150, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Aseo", desc: "Fact. J14A419471: Desengrasante Agentex ($2.450) + Lavaloza 1000g+ ($7.950)", prov: "Ara", pago: "Transferencia", val: 10400, dest: "Higiene" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Fact. PUVE16694: Ala 10.98kg ($76.86k), Costilla ($42.7k), Lomo ($33.81k), Hígado ($31.255k), Tocino ($14.28k), Hueso ($3.075k)", prov: "El Barcino", pago: "Crédito", val: 201980, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Extras", desc: "Fact. C12-184647: 2x Mentas Chao Fresa x100 ($16.600) — Mastercard Débito", prov: "Cigarrería La Rosa", pago: "Transferencia", val: 16600, dest: "Atención" },
              { fecha: "16.12.26", cat: "Extras", desc: "Encendedor eléctrico", prov: "Varios", pago: "Efectivo", val: 12000, dest: "Extras" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "Botellón de agua 18.5L", prov: "Agua", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "16.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Cocina", desc: "4 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 2000, dest: "Cocina" },
              { fecha: "16.12.26", cat: "Bebidas", desc: "5 L de zumo de limón ($11.900/L)", prov: "Pulpimorena", pago: "Transferencia", val: 59500, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 6FVE-33708: Arroz Florhuila x @ ($47.3k), Aguacate ($5.44k), Arveja ($3.6k), 2 Batavias ($4.6k), Habichuela ($2.574k), Refisal 1kg ($3k)", prov: "Farduss", pago: "Efectivo", val: 66514, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Extras", desc: "Fact. F9I1-1111887 (Ipanema): Tablero espuma borrado en seco ($16k)", prov: "Dollarcity", pago: "Efectivo", val: 16000, dest: "Extras" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 10000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. 8FVE-37732: 3 Batavias ($6.9k), Plátano 1.2kg ($3.6k), Zanahoria 1.4kg ($2.66k)", prov: "Farduss", pago: "Efectivo", val: 13160, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 11000, dest: "Bebidas" },
              { fecha: "17.12.26", cat: "Cocina", desc: "1 cubeta de huevos", prov: "Ara", pago: "Transferencia", val: 15000, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Aseo", desc: "50 Empaques J1 ($25k), 3 paq. Cubiertos x100 c/u ($14.4k), 3 L-1 ($7.2k), 2 Popular x60 ($18k), 2 Bolsas 10kg ($13k), 2 Bolsas 2kg ($6k), 2 Bolsas jugo ($5k), Domicilio ($6k)", prov: "Plásticos y Desechables", pago: "Transferencia", val: 94600, dest: "Empaques" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. PUVE16778: Lomo ancho 1.96kg ($82.32k), Molida 1.07kg ($23.54k), Pernil 3.345kg ($33.45k), Pechuga 1.31kg ($20.96k), Costilla res 2.075kg ($39.425k), Pulpa cerdo 3.895kg ($70.11k)", prov: "El Barcino", pago: "Crédito", val: 269805, dest: "Cocina" },
              { fecha: "17.12.26", cat: "Cocina", desc: "Fact. J14B288886: Sal Refisal 1000g (Tarj. Deb/Cred)", prov: "Ara", pago: "Transferencia", val: 2900, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Tocino carnú 1.185kg ($14.22k), Lengua 2.76kg ($55.2k), Hueso rojo 2.095kg ($10.475k), Pernil 4.03kg ($40.3k), Pulpa cerdo 2.9kg ($52.2k), Milanesa 3.045kg ($79.17k) + $1.006 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 252571, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Extras", desc: "Natilla Clientes", prov: "Natilla", pago: "Efectivo", val: 8000, dest: "Atención" },
              { fecha: "18.12.26", cat: "Cocina", desc: "Fact. HD44100: Filete tilapia 1.266kg ($31.65k), 2 Maíz peto 500g ($3.4k), 2 Fríjol Nima 460g ($7.9k)", prov: "Popular", pago: "Efectivo", val: 42950, dest: "Cocina" },
              { fecha: "18.12.26", cat: "Aseo", desc: "Fact. HD44100: 1 Guante Eterna T-9 Cocina Max", prov: "Popular", pago: "Efectivo", val: 7790, dest: "Higiene" },
              { fecha: "18.12.26", cat: "Extras", desc: "Fact. HD44100: 1 Delantal Occidente en tela", prov: "Popular", pago: "Efectivo", val: 10100, dest: "Dotación" },
              { fecha: "18.12.26", cat: "Bebidas", desc: "2 botellones de agua", prov: "Agua", pago: "Efectivo", val: 12000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Fact. 6FVE-34264: 0.75kg Naranja común", prov: "Farduss", pago: "Efectivo", val: 2550, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "5 plátanos maduros", prov: "Calle", pago: "Efectivo", val: 5300, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Pulpa cerdo 3.93kg ($70.74k), Hueso cerdo 2.965kg ($4.448k), Pernil 4.47kg ($44.7k), Lomo ancho 1.545kg ($64.89k) + $739 4x1000 Nu Bre-B", prov: "El Barcino", pago: "Transferencia", val: 185517, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 6000, dest: "Cocina" },
              { fecha: "19.12.26", cat: "Bebidas", desc: "Bolsa de hielo", prov: "Varios", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "19.12.26", cat: "Aseo", desc: "4 Contenedor #16 ($50.000) + 4 Toallas Tizu ($27.200)", prov: "Plásticos y Desechables", pago: "Efectivo", val: 77200, dest: "Empaques" }
            ],
            nominaDiaria: [
              { fecha: "14.12.26", dia: "Lunes", equipo: "Fabio ($90k, 8h), Jeydy ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "15.12.26", dia: "Martes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "16.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "17.12.26", dia: "Jueves", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "18.12.26", dia: "Viernes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "19.12.26", dia: "Sábado", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 }
            ],
            bannerNomina: `<strong>🔥 SEMANA 3 DICIEMBRE (14–19 Dic • 6 Jornadas • 412 Platos • $5.964.500 Ventas):</strong><br>Food Cost 30.98% ($1.847.846), Labor Cost 25.65% ($1.530.000), Aseo ($189.990), Extras ($123.200) → <strong>Utilidad operativa +$2.273.464 COP (+38.12%)</strong>.`
          },
          4: {
            nombreSemana: "Semana 4: 21 al 31 Diciembre (Cierre de Mes • 388 Platos • +$1.382k)",
            subtituloSemana: "Semana 4 de Diciembre de 2026 (21 al 31 de Diciembre • Cierre de Mes: 8 Jornadas Lun 21 – Mié 30)",
            cierre: "31.12.2026 • 12:27 (CIERRE DICIEMBRE 100% sincronizado: 24 jornadas, $21.065.000 ventas)",
            resumenPlatos: "388 Almuerzos servidos en 8 jornadas (Lun 21 – Mié 30 Dic)",
            superavitBadge: "Superávit Operativo Sem 4: +$1.382.424 COP (+22.68%)",
            margenBrutoBadge: "Labor Cost: 31.17% (Meta Óptima < 35%)",
            liquidezBadge: "Caja/Bancos Sem 4: $6.136.309 COP",
            badgePico: "Mar 29 Dic • 61 Platos ($915k)",
            cajaFisica: 3744309,
            bancosDigital: 2392000,
            liquidezTotal: 6136309,
            kpi: {
              ventas: 6096500,
              ventasSub: "388 almuerzos en 8 jornadas (Lun 21 – Mié 30 Dic)",
              corrPlatos: 313,
              corrSub: "$4.094.000 COP en 313 Corrientazos (67.2% de ventas • prom. $13.080 c/u)",
              ejecPlatos: 75,
              ejecLabel: "Ejecutivos (17) & Especiales (58)",
              ejecValText: "75 Platos (17 Ejec + 58 Esp)",
              ejecSub: "$1.612.000 COP ($450k Ejec + $1.162k Esp) + $222k empaques + $168.5k adic/postres/café",
              foodCostPct: 37.64,
              foodCostSub: "$2.294.895 COP (cocina + bebidas/zumo limón/panela/agua/café/hielo)",
              laborCostPct: 31.17,
              laborCostSub: "$1.900.000 COP en 8 jornadas (Lun 21 – Mié 30)",
              utilidad: 1382424,
              utilidadSub: "+22.68% utilidad operativa (Semana 4 cierre de mes Lun 21 – Mié 30)",
              liquidez: 6136309,
              liquidezSub: "Efectivo ($3.744.309) + Transferencias ($2.392.000) según Registro Dinero",
              capex: 2703670,
              capexSub: "Equipos y menaje 100% operativos"
            },
            pnl: {
              ventas: 6096500,
              efectivo: 3744309,
              transf: 2392000,
              corrVal: 4094000,
              corrPlatos: 313,
              ejecVal: 450000,
              ejecPlatos: 17,
              espVal: 1162000,
              espPlatos: 58,
              empaques: 222000,
              ajustes: 168500,
              ajustesDetalle: "Adiciones ($121.000) + Postres ($13.500) + Café Neto ($6.000) + Bolsa Café ($28.000) en Notion",
              costoMateriaPrima: 2294895,
              foodCostPct: 37.64,
              alimentosCocina: 2115157,
              alimentosCocinaDetalle: "Popular ($314.2k) + El Nevado ($443.2k) + El Barcino ($1.117.7k) + Alsur ($138.3k) + Farduss ($49.8k) + San Pedro ($5.1k) + Fruvacol ($9k) + Ara ($16.9k) + Las Brisas ($10.1k) + Aguacate ($11k)",
              bebidas: 179738,
              bebidasDetalle: "3 botellones agua ($17k) + 3 Garrafones 20L ($18k) + Café blend ($20k) + Pulpimorena 5L limón ($59.738) + Panela 12kg ($60k) + Hielo ($5k)",
              utilidadBruta: 3801605,
              margenBrutoPct: 62.36,
              nomina: 1900000,
              laborCostPct: 31.17,
              nominaDetalle: "8 jornadas: Lun 21 ($260k) + Mar 22 ($230k) + Mié 23 ($260k) + Jue 24 ($230k) + Sáb 26 ($230k) + Lun 28 ($230k) + Mar 29 ($230k) + Mié 30 ($230k)",
              aseo: 185129,
              aseoDetalle: "Mar 22 Ara ($7.870) + Plásticos ($16k) + Mié 23 Plásticos ($18.072) + Mar 29 Plásticos ($122.287) + Mar 29 Ara ($16.400) + Mié 30 Ara ($4.500)",
              extras: 334052,
              extrasDetalle: "Surtitodo ($60.680) + MercadoLibre ($119.900) + La Rosa ($16.600) + Tejidos ($18.072) + Torta ($10k) + Ads ($23k) + Camibuzos ($60k) + Tauro ($25.8k)",
              utilidadNeta: 1382424,
              margenNetoPct: 22.68
            },
            ventasDiarias: [
              { fecha: "21.12.26", dia: "Lunes", corr: 46, vCorr: 597000, ejec: 4, vEjec: 103000, esp: 6, vEsp: 120000, emp: 24000, adic: 56000, efec: 484000, transf: 429000, total: 900000, platos: 56, mix: "46 Corr + 4 Ejec + 6 Esp", mixBadge: "badge-good" },
              { fecha: "22.12.26", dia: "Martes", corr: 55, vCorr: 734000, ejec: 0, vEjec: 0, esp: 4, vEsp: 82000, emp: 22000, adic: 29000, efec: 584000, transf: 272000, total: 867000, platos: 59, mix: "55 Corr + 4 Esp", mixBadge: "badge-good" },
              { fecha: "23.12.26", dia: "Miércoles", corr: 39, vCorr: 506000, ejec: 0, vEjec: 0, esp: 12, vEsp: 240000, emp: 18000, adic: 28000, efec: 404309, transf: 411000, total: 792000, platos: 51, mix: "39 Corr + 12 Esp", mixBadge: "badge-good" },
              { fecha: "24.12.26", dia: "Jueves", corr: 26, vCorr: 352000, ejec: 2, vEjec: 50000, esp: 5, vEsp: 100000, emp: 14000, adic: 24500, efec: 394000, transf: 165000, total: 540500, platos: 33, mix: "26 Corr + 2 Ejec + 5 Esp", mixBadge: "badge-good" },
              { fecha: "26.12.26", dia: "Sábado", corr: 21, vCorr: 273000, ejec: 6, vEjec: 158000, esp: 7, vEsp: 140000, emp: 33000, adic: 4000, efec: 366000, transf: 242000, total: 608000, platos: 34, mix: "21 Corr + 6 Ejec + 7 Esp", mixBadge: "badge-good" },
              { fecha: "28.12.26", dia: "Lunes", corr: 38, vCorr: 493000, ejec: 3, vEjec: 75000, esp: 9, vEsp: 180000, emp: 40000, adic: 15000, efec: 434000, transf: 369000, total: 803000, platos: 50, mix: "38 Corr + 3 Ejec + 9 Esp", mixBadge: "badge-good" },
              { fecha: "29.12.26", dia: "Martes", corr: 50, vCorr: 646000, ejec: 1, vEjec: 32000, esp: 10, vEsp: 200000, emp: 33000, adic: 4000, efec: 702000, transf: 213000, total: 915000, platos: 61, mix: "50 Corr + 1 Ejec + 10 Esp", mixBadge: "badge-good" },
              { fecha: "30.12.26", dia: "Miércoles", corr: 38, vCorr: 493000, ejec: 1, vEjec: 32000, esp: 5, vEsp: 100000, emp: 38000, adic: 8000, efec: 376000, transf: 291000, total: 671000, platos: 44, mix: "38 Corr + 1 Ejec + 5 Esp", mixBadge: "badge-good" }
            ],
            compras: [
              { fecha: "20.12.26", cat: "Cocina", desc: "Fact. GW334186: Arroz Florhuila ($44.99k), 5 Fríjol ($19.75k), Lenteja/Arveja/Garbanzo ($9.05k), Pastas ($16.2k), Sal 3kg ($8.05k), Finas hierbas/Color ($3.8k)", prov: "Popular", pago: "Efectivo", val: 102090, dest: "Cocina" },
              { fecha: "21.12.26", cat: "Cocina", desc: "Recibo 0716: Tomate, zanahoria, cebolla blanca y tallo, papas (común, pastusa, criolla), 2 batavias, 10 plátanos verdes, cilantro y cimarrón", prov: "El Nevado", pago: "Efectivo", val: 41400, dest: "Cocina" },
              { fecha: "21.12.26", cat: "Cocina", desc: "Fact. PUVE16973: Pulpa cerdo 1.94kg ($34.92k), Molida 2.225kg ($48.95k), Hueso rojo ($7.425k), Tocino ($4.2k), Pernil 2.865kg ($28.65k)", prov: "El Barcino", pago: "Crédito", val: 124145, dest: "Cocina" },
              { fecha: "21.12.26", cat: "Cocina", desc: "Fact. FELC-4280: Crema leche 900g ($17.9k), Papa francesa 2.5kg ($16.5k), Syrope miel ($9.9k), Mayonesa ($9.8k), BBQ ($9.4k), 2 Miga pan ($7.6k), Mostaza ($6.5k), Tomate ($5.4k), Fécula ($5k), Leche ($4.2k) + Dom ($5k)", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 97200, dest: "Cocina" },
              { fecha: "21.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 6000, dest: "Cocina" },
              { fecha: "21.12.26", cat: "Bebidas", desc: "3 botellones de agua", prov: "Agua", pago: "Efectivo", val: 17000, dest: "Bebidas" },
              { fecha: "21.12.26", cat: "Bebidas", desc: "Media libra de café blend (bolsa)", prov: "Café Blend", pago: "Efectivo", val: 20000, dest: "Bebidas" },
              { fecha: "21.12.26", cat: "Extras", desc: "Regalo de Navidad (Fact. Z47C 23606)", prov: "Surtitodo", pago: "Efectivo", val: 60680, dest: "Bienestar" },
              { fecha: "21.12.26", cat: "Extras", desc: "Maleta de domicilio para el restaurante (T.Cred *2451 — 3 cuotas)", prov: "MercadoLibre", pago: "Crédito", val: 119900, dest: "Domicilios" },
              { fecha: "22.12.26", cat: "Cocina", desc: "Callo 1.58kg ($7.9k), Pechuga 2.38kg ($38.08k), Ala 3.73kg ($26.11k), Pulpa cerdo 3.635kg ($65.43k)", prov: "El Barcino", pago: "Transferencia", val: 137520, dest: "Cocina" },
              { fecha: "22.12.26", cat: "Cocina", desc: "Recibos 0736 y 0737: Mercado grande verduras, papas, plátanos y acarreo (+ $884 4x1000 Nu Bre-B)", prov: "El Nevado", pago: "Transferencia", val: 221784, dest: "Cocina" },
              { fecha: "22.12.26", cat: "Aseo", desc: "Fact. J14A422280: 2 Desengrasante Agentex ($4.9k) + 3 Esponjas Esp Ace ($2.97k)", prov: "Ara", pago: "Transferencia", val: 7870, dest: "Higiene" },
              { fecha: "22.12.26", cat: "Aseo", desc: "4 paquetes de bolsas para cubiertos (Porta Cubierto Bio) — Pagó Sergio (pendiente reembolso)", prov: "Plásticos", pago: "Efectivo", val: 16000, dest: "Empaques" },
              { fecha: "22.12.26", cat: "Extras", desc: "Fact. C11-461130: 2 paquetes de dulces Mentas Chao Fresa x100", prov: "La Rosa", pago: "Transferencia", val: 16600, dest: "Bienestar" },
              { fecha: "23.12.26", cat: "Cocina", desc: "Hígado 1.465kg, Pulpa cerdo 4.155kg, Lomo ancho 1.525kg, Hueso rojo 2.060kg, Pernil 4.030kg — Total 13.235kg", prov: "El Barcino", pago: "Transferencia", val: 217275, dest: "Cocina" },
              { fecha: "23.12.26", cat: "Bebidas", desc: "5L de zumo de limón (Transf. Nu a Edna Rocío Floriano + 4x1000; 1L pasó a Gastrobar)", prov: "Pulpimorena", pago: "Transferencia", val: 59738, dest: "Bebidas" },
              { fecha: "23.12.26", cat: "Bebidas", desc: "Bolsa de hielo", prov: "Hielo", pago: "Efectivo", val: 5000, dest: "Bebidas" },
              { fecha: "23.12.26", cat: "Aseo", desc: "30 empaques J1 (+ 4x1000 Nu Bre-B)", prov: "Plásticos y Desechables del Huila", pago: "Transferencia", val: 18072, dest: "Empaques" },
              { fecha: "24.12.26", cat: "Cocina", desc: "Carnes (Nu Bre-B $133.225 + $533 4x1000)", prov: "El Barcino", pago: "Transferencia", val: 133758, dest: "Cocina" },
              { fecha: "24.12.26", cat: "Cocina", desc: "Fact. 6FVE-35622: 3 batavias ($8.25k), aguacate ($6.14k), habichuela ($4.4k), plátano ($3.74k), zanahoria ($2.93k), pepino ($1.3k), bolsa ($350)", prov: "Farduss", pago: "Transferencia", val: 27108, dest: "Cocina" },
              { fecha: "24.12.26", cat: "Cocina", desc: "Fact. BV944081: Plátano verde 1.504 kg", prov: "Supermercado San Pedro", pago: "Transferencia", val: 5114, dest: "Cocina" },
              { fecha: "24.12.26", cat: "Extras", desc: "Bordado de maletín de domicilio — Danith Sánchez (Nu Bre-B $18.000 + $72 4x1000)", prov: "Tejidos y Bordados del Huila", pago: "Transferencia", val: 18072, dest: "Domicilios" },
              { fecha: "24.12.26", cat: "Bebidas", desc: "Garrafón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "24.12.26", cat: "Extras", desc: "Torta", prov: "Varios", pago: "Efectivo", val: 10000, dest: "Bienestar" },
              { fecha: "26.12.26", cat: "Cocina", desc: "Fact. HD55557: 3 Arroz Florhuila ($6.45k), 3 Frijol Nima ($11.85k), 2 Macarrón ($3.5k), 1 Fideo ($3.25k)", prov: "Popular", pago: "Transferencia", val: 25050, dest: "Cocina" },
              { fecha: "26.12.26", cat: "Cocina", desc: "Pulpa cerdo 1.075kg ($19.35k), Hueso rojo 1.55kg ($7.75k), Pecho 1.575kg ($40.95k), Pernil 3.36kg ($33.6k) — 7.56kg", prov: "El Barcino", pago: "Transferencia", val: 101650, dest: "Cocina" },
              { fecha: "26.12.26", cat: "Cocina", desc: "Recibo 0785: 6lb pastusa, 3lb criolla, 3lb tallo, tomate, 3 pepinos, 4 batavias, 4lb zanahoria, 20 plátanos, blanca, habichuela", prov: "El Nevado", pago: "Transferencia", val: 106000, dest: "Cocina" },
              { fecha: "26.12.26", cat: "Bebidas", desc: "6 kg de panela", prov: "El Nevado", pago: "Transferencia", val: 30000, dest: "Bebidas" },
              { fecha: "26.12.26", cat: "Cocina", desc: "Fact. 6FVE-36075: Arroz Florhuila 500g ($2k), Aguacate 0.39kg ($5.15k), Huevos x30 ($15.5k)", prov: "Farduss", pago: "Efectivo", val: 22648, dest: "Cocina" },
              { fecha: "26.12.26", cat: "Cocina", desc: "Fact. HD56363: Arroz Florhuila @ ($48.2k), 5 Fríjol Nima ($19.75k), Sal Refisal 3kg ($8.05k), Pastas Comarrico/San Remo/Córdoba ($23.7k), Quinua ($5.9k), Vinagre ($5.95k), 2 Superarepa ($4.2k), Lenteja/Arveja/Peto ($5.05k)", prov: "Popular", pago: "Transferencia", val: 120800, dest: "Cocina" },
              { fecha: "28.12.26", cat: "Cocina", desc: "Pernil 1.87kg ($18.7k), Pulpa cerdo 1.06kg ($19.08k), Pechuga 1.315kg ($21.04k), Hueso rojo ($7.55k), Molida 2.025kg ($44.55k) + $444 4x1000", prov: "El Barcino", pago: "Transferencia", val: 111364, dest: "Cocina" },
              { fecha: "28.12.26", cat: "Bebidas", desc: "Garrafón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "28.12.26", cat: "Cocina", desc: "Aguacate", prov: "Calle", pago: "Efectivo", val: 5000, dest: "Cocina" },
              { fecha: "29.12.26", cat: "Aseo", desc: "100 J1 ($49.5k), 3 Cont 16oz ($37.5k), Cuchillo/Tenedor/Cuchara x100 ($14.4k), 3 Tisu ($20.4k) + $487 4x1000 Nu Bre-B", prov: "Plásticos y Desechables del Huila", pago: "Transferencia", val: 122287, dest: "Empaques" },
              { fecha: "29.12.26", cat: "Extras", desc: "Publicidad WhatsApp — Pagó Sergio con T. Crédito personal (pendiente reembolso)", prov: "Meta / WhatsApp Ads", pago: "Crédito", val: 23000, dest: "Marketing" },
              { fecha: "29.12.26", cat: "Cocina", desc: "1 paq Chorizo Rancherito + 1 paq Papa Francesa Fritter 2.5kg + $164 4x1000 Nu Bre-B", prov: "Alsur Salsamentaria", pago: "Transferencia", val: 41064, dest: "Cocina" },
              { fecha: "29.12.26", cat: "Aseo", desc: "Fact. J14A424873: Blanqueador Agentex ($3.1k) + Desengrasante Agentex ($2.45k) + Detergente Edén ($10.85k)", prov: "Ara", pago: "Efectivo", val: 16400, dest: "Higiene" },
              { fecha: "29.12.26", cat: "Bebidas", desc: "Garrafón de agua 20L", prov: "Agua", pago: "Efectivo", val: 6000, dest: "Bebidas" },
              { fecha: "29.12.26", cat: "Extras", desc: "2 Camibuzos (uniformes)", prov: "Tienda Escolar", pago: "Efectivo", val: 60000, dest: "Bienestar" },
              { fecha: "29.12.26", cat: "Cocina", desc: "Recibo 0818: Verduras, papas (pastusa/criolla), arracacha, ahuyama, yuca, plátano verde y batavias", prov: "El Nevado", pago: "Transferencia", val: 74000, dest: "Cocina" },
              { fecha: "29.12.26", cat: "Bebidas", desc: "Recibo 0818: 6 kg de panela", prov: "El Nevado", pago: "Transferencia", val: 30000, dest: "Bebidas" },
              { fecha: "29.12.26", cat: "Cocina", desc: "Pecho 1.5kg ($39k), Pulpa cerdo ($19.53k), Pechuga 5.99kg ($95.84k), Tocino ($13.5k), Hueso ($2.51k), Lomo ancho ($32.97k)", prov: "El Barcino", pago: "Transferencia", val: 203352, dest: "Cocina" },
              { fecha: "30.12.26", cat: "Cocina", desc: "Fact. GW351443: Molida 0.402kg ($10.85k) + Lomo cerdo 3.264kg ($45.63k) + Aguacate 0.458kg ($5.63k) + Galletas Noel ($4.2k)", prov: "Popular", pago: "Efectivo", val: 66310, dest: "Cocina" },
              { fecha: "30.12.26", cat: "Cocina", desc: "Fact. ZPOS-25943: 2 kg Lechuga Batavia Grande", prov: "Fruvacol", pago: "Efectivo", val: 9000, dest: "Cocina" },
              { fecha: "30.12.26", cat: "Cocina", desc: "Fact. J14B292543: Cebolla blanca 0.465kg ($2.32k) + Huevos x30 ($14.49k) + donación ($44)", prov: "Ara", pago: "Efectivo", val: 16850, dest: "Cocina" },
              { fecha: "30.12.26", cat: "Aseo", desc: "Fact. J14C080891: Lavaloza crema Agentex ($2.75k) + Toalla cocina Arbor ($1.75k)", prov: "Ara", pago: "Transferencia", val: 4500, dest: "Higiene" },
              { fecha: "30.12.26", cat: "Cocina", desc: "Pernil 3.36kg ($33.6k) + Lomo ancho 0.765kg ($32.13k) + Hígado 1.205kg ($22.895k)", prov: "El Barcino", pago: "Transferencia", val: 88625, dest: "Cocina" },
              { fecha: "30.12.26", cat: "Extras", desc: "Fact. 7704 46408: 5 Cintas papel ($7.5k) + Tapete Bienvenido 3D ($15k) + Vela x10 ($3.3k)", prov: "Tauro (Soluciones MAF)", pago: "Transferencia", val: 25800, dest: "Local" },
              { fecha: "31.12.26", cat: "Cocina", desc: "Fact. PA 200432: Bondiola de cerdo 0.505 kg", prov: "Carnes Las Brisas", pago: "Efectivo", val: 10050, dest: "Cocina" }
            ],
            nominaDiaria: [
              { fecha: "21.12.26", dia: "Lunes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "22.12.26", dia: "Martes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "23.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 4h), Camila ($30k, 4h)", total: 260000 },
              { fecha: "24.12.26", dia: "Jueves", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "26.12.26", dia: "Sábado", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "28.12.26", dia: "Lunes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 7h), Martha ($30k, 8h)", total: 230000 },
              { fecha: "29.12.26", dia: "Martes", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 8h), Martha ($30k, 4h)", total: 230000 },
              { fecha: "30.12.26", dia: "Miércoles", equipo: "Jeydy ($90k, 8h), María ($60k, 8h), Karen ($50k, 8h), Martha ($30k, 8h)", total: 230000 }
            ],
            bannerNomina: `<strong>🏆 CIERRE DICIEMBRE 2026 (24 Jornadas • 1.416 Platos • $21.065.000 Ventas):</strong><br>Sem 4 (8 jornadas): Food Cost 37.64% ($2.294.895), Labor Cost 31.17% ($1.900.000) → <strong>Utilidad Sem 4 +$1.382.424 (+22.68%) • Utilidad Neta Mes +$4.173.960 COP (+19.81%)</strong>.`
          }
        }
      }
    };

// Inicialización de estado para usar en cualquier App (React, Vue, Next.js, Node.js, React Native, Flutter/WebView)
let appData = JSON.parse(JSON.stringify(DATOS_INICIALES));
const MODELO_CALCULADO = calcularModeloCompleto();
const CATALOGO_42_PROTEINAS = obtenerCatalogo42Proteinas(MODELO_CALCULADO);

const AMANTE_RESTAURANTE_DB = {
  meta: {
    restaurante: "Amante Restaurante",
    moneda: "COP",
    ultimaActualizacion: "2026-12-31 12:27",
    costosFijosNoviembreNotion: {
      renta: 900000,
      luz: 614000,
      gas: 228000,
      lucasPos: 44700,
      agua: 18600,
      totalFijosMes: 1805300
    },
    fijosDiciembrePagados: {
      renta: 900000,
      luz: 731650,
      gas: 228000,
      claro: 50000,
      agua: 30070,
      marketing: 37500,
      lucasPos: 44678,
      totalPagado: 2021898
    },
    retirosDuenoDic: [
      { fecha: "2026-12-21", concepto: "Retiro / Pago dueño Sergio (Efectivo)", valor: 1000000 },
      { fecha: "2026-12-14", concepto: "Retiro Sergio (Restaurante)", valor: 137000 },
      { fecha: "2026-12-04", concepto: "Pago / Retiro Sergio", valor: 150000 },
            { fecha: "2026-12-02", concepto: "Sueldo / Retiro Sergio (Notion)", valor: 543500 }
    ],
    ajusteCajaBase: {
      diciembre: { efectivo: 4329000, transf: 296000 }
    },
    obligacionesLegales2027: [
      { id: "camara-2027", titulo: "Renovación Cámara de Comercio", entidad: "Cámara de Comercio de Neiva", fechaLimite: "2027-03-31", fechaTexto: "Hasta 31 Mar 2027", categoria: "Registro Mercantil", nota: "Renovación anual obligatoria de matrícula mercantil y establecimiento de comercio (enero a marzo)." },
      { id: "ica-neiva-2027", titulo: "Impuesto Industria y Comercio (ICA)", entidad: "Alcaldía de Neiva • Secretaría de Hacienda", fechaLimite: "2027-03-31", fechaTexto: "Mar – Abr 2027 (según NIT)", categoria: "Alcaldía / Impuestos", nota: "Declaración y pago anual de ICA + Avisos y Tableros (verificar calendario tributario Neiva 2027)." },
      { id: "bomberos-2027", titulo: "Certificado Bomberos y Extintores", entidad: "Bomberos de Neiva / Alcaldía", fechaLimite: "2027-03-31", fechaTexto: "Anual • Mar 2027", categoria: "Alcaldía / Seguridad", nota: "Inspección de seguridad y recarga vigente de extintores para establecimiento abierto al público." },
      { id: "sayco-2027", titulo: "Derechos de Autor (Música)", entidad: "Sayco & Acinpro / OSA", fechaLimite: "2027-03-31", fechaTexto: "Anual • Mar 2027", categoria: "Establecimiento", nota: "Solo aplica si se reproduce música comercial en el salón." },
      { id: "dian-renta-2027", titulo: "Declaración de Renta / Régimen Simple", entidad: "DIAN", fechaLimite: "2027-08-15", fechaTexto: "Abr – Oct 2027 (según cédula/NIT)", categoria: "Impuestos Nacionales", nota: "RST (abril 2027) o Renta Persona Natural (agosto–octubre 2027 según últimos 2 dígitos)." },
      { id: "salud-2027", titulo: "Manipulación de Alimentos & Sanidad", entidad: "Secretaría de Salud de Neiva", fechaLimite: "2027-11-01", fechaTexto: "Anual • Nov 2027", categoria: "Sanitario", nota: "Renovación anual de certificados del equipo y concepto sanitario del local (cumplido en nov 2026)." },
      { id: "contratos-2027", titulo: "Formatos de Turno y Soporte Laboral", entidad: "Control Interno Restaurante", fechaLimite: "2027-12-31", fechaTexto: "Permanente (cada turno)", categoria: "Laboral", nota: "Todo colaborador firma soporte de pago por turno. Verificar afiliaciones vigentes." }
    ],
    inventarioInsumosBase: [
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Empaque J1", stock: 110, min: 20, und: "und" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Aluminios", stock: 3, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Sopera Hicopor 16onz", stock: 8.25, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Bolsa Plastica 10kgr", stock: 3, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Bolsa Plastica 2kgr", stock: 3, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Bolsa de kilo", stock: 3, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Bolsas de jugos", stock: 3, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Trio de cubiertos plasticos", stock: 3.65, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Porta Cubierto Bio", stock: 4, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Servilletas", stock: 1, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Plásticos", nombre: "Bolsa de basura", stock: 1, min: 1, und: "paq" },
      { cat: "Empaques para almuerzos", prov: "Papelería", nombre: "Cinta Papel", stock: 7, min: 1, und: "rollo" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Limpido", stock: 2, min: 1, und: "und" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Detergente", stock: 2, min: 1, und: "und" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Lavaloza", stock: 4, min: 1, und: "und" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Limpia piso", stock: 0, min: 1, und: "und" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Papel higienico", stock: 4, min: 1, und: "paq" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Papel de lavamanos", stock: 8, min: 1, und: "paq" },
      { cat: "Limpieza y aseo", prov: "ARA", nombre: "Desengrasante", stock: 2, min: 1, und: "und" },
      { cat: "Salón Clientes", prov: "ARA", nombre: "Aji", stock: 2, min: 1, und: "und" },
      { cat: "Salón Clientes", prov: "Plásticos", nombre: "Palillos", stock: 2, min: 1, und: "caja" },
      { cat: "Salón Clientes", prov: "ARA", nombre: "Salero", stock: 12, min: 1, und: "und" },
      { cat: "Salón Clientes", prov: "La Rosa", nombre: "Dulces", stock: 2, min: 1, und: "paq" },
      { cat: "Cocina y Bebidas", prov: "Pulpimorena", nombre: "Zumo de limon", stock: 0, min: 1, und: "L" },
      { cat: "Cocina y Bebidas", prov: "El Nevado / Popular", nombre: "Panela", stock: 13.5, min: 1, und: "kg" }
    ]
  },
  datosIniciales: DATOS_INICIALES,
  modeloCalculado: MODELO_CALCULADO,
  catalogo42Proteinas: CATALOGO_42_PROTEINAS,
  historialOperativoNotion: AUDITORIA_DATA
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    DATOS_INICIALES,
    AUDITORIA_DATA,
    AMANTE_RESTAURANTE_DB,
    calcularModeloCompleto,
    obtenerCatalogo42Proteinas,
    getCostoUnitario,
    formatCOP,
    formatNumber
  };
}