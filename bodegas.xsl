<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8" indent="yes"/>

    <!-- Clave para agrupar las filas por municipio (agrupación de Muenchian, XSLT 1.0) -->
    <xsl:key name="por-municipio" match="row" use="municipality"/>

    <xsl:template match="/">
        <html lang="es">
        <head>
            <meta charset="UTF-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
            <title>Vino y se quedó - Guía de Lugares para Beber Vino</title>
            <link rel="icon" type="image/png" href="favicon.png"/>
            <link rel="shortcut icon" href="favicon.ico"/>
            <link rel="icon" type="image/png" sizes="48x48" href="data:image/png;base64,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"/>
            <link rel="apple-touch-icon" href="apple-touch-icon.png"/>
            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Playfair+Display:ital,wght@0,600;1,400&amp;display=swap" rel="stylesheet"/>
            <link rel="stylesheet" href="Styles.css"/>
        </head>
        <body>

            <!-- Panel lateral izquierdo con imágenes reales del XML (bucle repetido para scroll continuo) -->
            <div class="vineyard-side-panel vineyard-side-panel--left">
                <div class="vineyard-side-panel__track" style="animation-duration: {count(rows/row) * 3}s">
                    <xsl:for-each select="rows/row">
                        <img src="{normalize-space(image)}" alt="{documentName}" loading="lazy"/>
                    </xsl:for-each>
                    <xsl:for-each select="rows/row">
                        <img src="{normalize-space(image)}" alt="{documentName}" loading="lazy"/>
                    </xsl:for-each>
                </div>
            </div>

            <header>
                <nav class="menu-ciudades" id="menu-ciudades" aria-label="Ir a una ciudad">
            <button type="button" id="btn-ciudades" aria-haspopup="true" aria-expanded="false">
                <span class="menu-icono">&#9776;</span><span class="menu-texto"> Ciudades</span> <span class="menu-flecha">&#9662;</span>
            </button>
            <ul id="lista-ciudades">
                    <xsl:for-each select="rows/row[generate-id() = generate-id(key('por-municipio', municipality)[1])]">
                        <xsl:sort select="municipality" data-type="text" lang="es"/>
                        <li><a href="#ciudad-{position()}"><xsl:value-of select="municipality"/><span class="menu-contador"><xsl:value-of select="count(key('por-municipio', municipality))"/></span></a></li>
                    </xsl:for-each>
                </ul>
        </nav>
        
                <h1>
                    <span class="font-serif">Vino y se quedó</span>
                    <span id="uva-secreta" style="cursor: pointer; margin-left: 10px; display: inline-block; user-select: none;" title="¿Qué pasa si pulsas aquí?"><img src="logo.png" class="logo-uva" alt="Logo Vino y se quedó"/></span>
                </h1>
            </header>

            <main>
                <section class="contenido">
                    <h2 class="font-serif">Rincones seleccionados para disfrutar de cada copa</h2>
                    <p class="subtitulo">Haz clic en cualquiera de los locales para abrir su ficha detallada.</p>

                    <!-- Bodegas agrupadas por municipio (A-Z) y ordenadas por nombre (A-Z) dentro de cada uno -->
                    <div id="grid-container">
                        <xsl:for-each select="rows/row[generate-id() = generate-id(key('por-municipio', municipality)[1])]">
                            <xsl:sort select="municipality" data-type="text" lang="es"/>
                            <section class="grupo-ciudad" id="ciudad-{position()}">
                                <h3 class="ciudad-titulo font-serif">
                                    <xsl:value-of select="municipality"/>
                                    <xsl:text> </xsl:text>
                                    <span class="ciudad-contador"><xsl:value-of select="count(key('por-municipio', municipality))"/></span>
                                </h3>
                                <div class="grid-bodegas">
                                    <xsl:for-each select="key('por-municipio', municipality)">
                                        <xsl:sort select="documentName" data-type="text" lang="es"/>
                                        <div class="item-bodega" data-index="{count(preceding-sibling::row)}">
                                            <img src="{normalize-space(image)}" alt="{documentName}" loading="lazy"/>
                                            <div class="tag"><xsl:value-of select="restorationType"/></div>
                                            <h3><xsl:value-of select="documentName"/></h3>
                                            <div class="localizacion"><span class="pin">📍</span> <xsl:value-of select="municipality"/><xsl:if test="territory">, <xsl:value-of select="territory"/></xsl:if></div>
                                        </div>
                                    </xsl:for-each>
                                </div>
                            </section>
                        </xsl:for-each>
                    </div>

                    <div style="text-align: center; margin-top: 50px; margin-bottom: 20px;">
                        <button id="btn-fondo-xml" class="btn-fondo-oculto"><svg xmlns="http://www.w3.org/2000/svg" class="icono-mascara" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 8.5c3.2-1.8 6.4-2.2 9.5-.8 3.1-1.4 6.3-1 9.5.8-.4 4.6-2.6 8.2-5.6 8.2-1.9 0-3.1-1.2-3.9-2.8-.8 1.6-2 2.8-3.9 2.8-3 0-5.2-3.6-5.6-8.2z"/><path d="M6 11.2c1.2-.8 2.8-.8 3.8.2-.9 1-2.7 1.1-3.8-.2z"/><path d="M18 11.2c-1.2-.8-2.8-.8-3.8.2.9 1 2.7 1.1 3.8-.2z"/><path d="M12 7.7V5.6"/><circle cx="12" cy="4.4" r="1"/></svg> Revelar Datos Técnicos del XML</button>
                    </div>
                </section>
            </main>

            <div id="notificacion-xml-secreta" class="notificacion-xml">
                <span id="contador-locales">Lugares recomendados parseados desde XML: <strong><xsl:value-of select="count(rows/row)"/></strong> • Actualizado en tiempo real</span>
            </div>

            <!-- Ficha detallada modal -->
            <div class="modal-ficha" id="modal-visor">
                <div class="modal-contenido">
                    <button class="btn-cerrar" id="btn-cerrar-modal">&#215;</button>
                    <img id="modal-imagen" src="" alt="Bodega"/>
                    <div class="tag" id="modal-tag">Categoría</div>
                    <h2 class="font-serif" id="modal-titulo">Nombre</h2>
                    <div class="modal-meta" id="modal-meta">Localidad</div>
                    <p class="modal-descripcion" id="modal-descripcion">Descripción...</p>

                    <div class="bloque-info">
                        <div id="modal-direccion">📍 <strong>Dirección:</strong> </div>
                        <div id="modal-telefono">📞 <strong>Teléfono:</strong> </div>
                        <div id="modal-email">✉️ <strong>Contacto:</strong> </div>
                    </div>
                    <a href="#" target="_blank" rel="noopener noreferrer" class="btn-enlace" id="modal-web-btn">Visitar Sitio Web</a>
                </div>
            </div>

            <!-- Panel lateral derecho con imágenes reales del XML -->
            <div class="vineyard-side-panel vineyard-side-panel--right">
                <div class="vineyard-side-panel__track" style="animation-duration: {count(rows/row) * 3}s">
                    <xsl:for-each select="rows/row">
                        <img src="{normalize-space(image)}" alt="{documentName}" loading="lazy"/>
                    </xsl:for-each>
                    <xsl:for-each select="rows/row">
                        <img src="{normalize-space(image)}" alt="{documentName}" loading="lazy"/>
                    </xsl:for-each>
                </div>
            </div>

            <!-- app.js gestiona clics, modal y la uva secreta -->
            <script src="app.js"><xsl:text> </xsl:text></script>
        </body>
        </html>
    </xsl:template>
</xsl:stylesheet>
