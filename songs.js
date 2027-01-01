// Números 1 de LOS40 (España), 1966–2026.
// Fuente: Wikipedia en español, "Anexo:Canciones número uno de Los 40 Principales…" (una página por década).
// Formato de cada línea: AÑO|TÍTULO|ARTISTA  (año = primer año en que fue número 1).
// Se han quitado popurrís, discos de Operación Triunfo y reediciones con año engañoso.
// Para añadir canciones, añade líneas con el mismo formato.

const LOS40_RAW = `
1966|Monday, Monday|The Mamas & The Papas
1966|Un sorbito de champagne|Los Brincos
1966|Girl|The Beatles
1966|Paint It Black|The Rolling Stones
1966|Strangers In The Night|Frank Sinatra
1966|To Make a Big Man Cry|Tom Jones
1966|Black Is Black|Los Bravos
1966|Lady Pepa|Los Pekenikes
1966|La resa dei conti|Ennio Morricone
1966|Como ayer|Bruno Lomas
1966|River Deep, Mountain High|Ike & Tina Turner
1966|With a Girl Like You|The Troggs
1966|Sittin' and Thinkin'|The Spencer Davis Group
1967|Hi-Lili, Hi-Lo|Alan Price Set
1967|La moto|Los Bravos
1967|Reach Out I'll Be There|The Four Tops
1967|Land of 1000 Dances|Wilson Pickett
1967|Winchester Cathedral|The New Vaudeville Band
1967|Good Vibrations|The Beach Boys
1967|Hablemos de amor|Raphael
1967|Marionetas en la cuerda|Sandie Shaw
1967|Nada|Juan y Junior
1967|Inch' Allah|Salvatore Adamo
1967|Lola|Los Brincos
1967|A Whiter Shade of Pale|Procol Harum
1967|All You Need Is Love|The Beatles
1967|San Francisco|Scott McKenzie
1967|Los chicos con las chicas|Los Bravos
1967|Aranjuez mon amour|Richard Anthony
1968|Cállate niña|Pic-Nic
1968|Soul Finger|The Bar-Kays
1968|Pata Pata|Miriam Makeba
1968|I'm Coming Home|Tom Jones
1968|La, la, la|Massiel
1968|Congratulations|Cliff Richard
1968|Delilah|Tom Jones
1968|Get On Your Knees|Los Canarios
1968|Oh Lord, Why Lord|Pop-Tops
1968|Those Were The Days|Mary Hopkin
1968|Hey Jude|The Beatles
1969|Eloise|Barry Ryan
1969|Las flechas del amor|Karina
1969|Vivo cantando|Salomé
1969|Casatschock|Georgie Dann
1969|Cuéntame|Fórmula V
1969|Mama|Jean Jacques
1969|Get Back|The Beatles
1969|María Isabel|Los Payos
1969|I'm Going Home|Ten Years After
1969|The Ballad of John & Yoko|The Beatles
1969|In The Ghetto|Elvis Presley
1969|La charanga|Juan Pardo
1969|In The Year 2525|Zager & Evans
1969|Sugar, Sugar|The Archies
1970|El abuelo Vítor|Víctor Manuel
1970|Venus|Shocking Blue
1970|Gwendolyne|Julio Iglesias
1970|Un rayo de sol|Los Diablos
1970|Corpiño xeitoso|Andrés do Barro
1970|El cóndor pasa|Simon & Garfunkel
1970|Yellow River|Christie
1970|N'a veiriña do mar|María Ostiz
1970|Quiero abrazarte tanto|Víctor Manuel
1970|Te quiero, te quiero|Nino Bravo
1971|Candida|Dawn
1971|My Sweet Lord|George Harrison
1971|Qué será|José Feliciano
1971|Love Story|Francis Lai
1971|Baby Jump|Mungo Jerry
1971|En mis sueños|Blume
1971|Borriquito|Peret
1971|Sing, Sing, Barbara|Laurent
1971|Brown Sugar|The Rolling Stones
1971|Yo confieso|Mari Trini
1971|Carmen|Trébol
1971|Help, ayúdame|Tony Ronald
1971|Mamy Blue|Joel Dayde
1971|Get It On|T. Rex
1971|Maggie May|Rod Stewart
1971|Pandeirada|Andrés do Barro
1971|Manda Christmas|Los Diablos
1972|El chico de la armónica|Micky
1972|The Witch Queen of New Orleans|Redbone
1972|Hello Buddy|The Tremeloes
1972|El refugio|Miguel Ríos
1972|Soley Soley|Middle of the Road
1972|Yo no soy esa|Mari Trini
1972|Un beso y una flor|Nino Bravo
1972|I Love You Baby|Tony Ronald
1972|Ve con él|Basilio
1972|Oh, Oh, July|Los Diablos
1972|Adiós tristezas|Micky
1972|Mátame|Arena caliente
1972|Por una mujer|Julio Iglesias
1972|Tiempo feliz|Marisol
1972|Take Me Bak 'Ome|Slade
1972|Cantares|Miguel Ríos
1972|Amor, háblame dulcemente|Andy Williams
1972|Woman To Woman|Joe Cocker
1973|Por si tú quieres saber|Jairo
1973|Amor... amar|Camilo Sesto
1973|Pardon Me Sir|Joe Cocker
1973|Charly|Santabárbara
1973|Velvet Mornings|Demis Roussos
1973|Get Down|Gilbert O'Sullivan
1973|Eva María|Fórmula V
1973|Todo por nada|Camilo Sesto
1973|América, América|Nino Bravo
1973|Goodbye, My Love, Goodbye|Demis Roussos
1973|La estrella de David|Juan Bau
1974|48 Crash|Suzi Quatro
1974|Una, dos y tres|Patxi Andión
1974|Photograph|Ringo Starr
1974|La distancia|Roberto Carlos
1974|The Ballroom Blitz|The Sweet
1974|Devil Gate Drive|Suzi Quatro
1974|Someday, Somewhere|Demis Roussos
1974|Waterloo|ABBA
1974|Ayudadme|Camilo Sesto
1974|Tómame o déjame|Mocedades
1974|Conversaciones conmigo mismo|Juan Pardo
1974|Todo el tiempo del mundo|Manolo Otero
1974|Actitudes|Roberto Carlos
1975|Hi-Jack|Barrabás
1975|Quédate|Miguel Gallardo
1975|I Can Help|Billy Swan
1975|Penas|Juan Bau
1975|You're The First, The Last, My Everything|Barry White
1975|El bimbó|Georgie Dann
1975|Y te vas|José Luis Perales
1975|Melina|Camilo Sesto
1975|Paloma blanca|George Baker
1975|Saca el güiski Cheli|Desmadre 75
1975|Feelings|Morris Albert
1975|El solitario|Nubes grises
1975|The Hustle|Van McCoy
1975|One of These Nights|Eagles
1975|Secretaria|Mocedades
1975|Amor, amor|Lolita
1975|Vete, vete|Daniel Velázquez
1975|Que no soy yo|Joan Baptista Humet
1976|Hoy tengo ganas de ti|Miguel Gallardo
1976|Natacha y yo|Juan Bau
1976|Jamás|Camilo Sesto
1976|Quisiera decir tu nombre|José Luis Perales
1976|Sabato pomeriggio|Claudio Baglioni
1976|Disco Stomp|Hamilton Bohannon
1976|Propuesta|Roberto Carlos
1976|Júrame|Juan Camacho
1976|Si no te amase|Junior
1976|Esa eres tú|Danny Daniel
1976|Adiós|Tony Landa
1976|Échame a mí la culpa|Albert Hammond
1976|Getsemaní|Camilo Sesto
1976|Háblame del mar, marinero|Marisol
1976|El sur|Los Puntos
1976|Quién compra una canción|Sergio y Estíbaliz
1976|Europa|Santana
1976|Sólo tú|Camilo Sesto
1976|Tú y yo|Cecilia
1976|Si tú fueras mi mujer|Lorenzo Santamaría
1976|O tú o nada|Pablo Abraira
1976|Fantasía|Juan Bau
1976|Nada va a cambiar el mundo|Los Ángeles
1976|No, no hay nadie más|Ángela Carrasco
1976|Dónde están tus ojos negros|Santabárbara
1976|De amor ya no se muere|Gianni Bella
1976|Don't Go Breaking My Heart|Elton John
1976|Libertad sin ira|Jarcha
1977|Terciopelo|Joan Baptista Humet
1977|Memorias|Camilo Sesto
1977|Otro ocupa mi lugar|Miguel Gallardo
1977|If You Leave Me Now|Chicago
1977|Y te amaré|Ana & Johnny
1977|Ella|Luis Fierro
1977|Sí|José Luis Perales
1977|Gavilán o paloma|Pablo Abraira
1977|Sólo era un niño|Mocedades
1977|Linda|Miguel Bosé
1977|Morir al lado de mi amor|Demis Roussos
1977|Eres toda una mujer|Albert Hammond
1977|Mi buen amor|Camilo Sesto
1977|Te quiero con locura|Mari Trini
1977|Desnúdate|Miguel Gallardo
1977|Cisne cuello negro|Basilio
1977|Rockollection|Laurent Voulzy
1977|Credo|Elsa Baeza
1977|Give a Little Bit|Supertramp
1977|Bellísimo|Gonzalo
1978|Terminado|Albert Hammond
1978|Te amo|Umberto Tozzi
1978|Llamarada|Lorenzo Santamaría
1978|Y... no|Camilo Sesto
1978|Abrázame y quiéreme|Paolo Salvatore
1978|Niña|Sandro Giacobbe
1978|Amor mío, ¿cómo estás?|Miguel Bosé
1978|Stayin' Alive|Bee Gees
1978|Cara de gitana|Daniel Magal
1978|Necesito un trago|Tequila
1978|Fue tan poco tu cariño|Rocío Dúrcal
1978|Gorrión|Miguel Gallardo
1978|El boxeador|Laredo
1978|Sólo tú|Matia Bazar
1978|Anna|Miguel Bosé
1978|Night Fever|Bee Gees
1978|Rivers of Babylon|Boney M.
1978|¿Quién te cantará?|Mocedades
1978|Esperanzas|Pecos
1978|Espinita|Albert Hammond
1978|Got a Feeling|Patrick Juvet
1978|FM|Steely Dan
1978|You're The One That I Want|John Travolta & Olivia Newton-John
1978|Tú|Umberto Tozzi
1978|Rasputin|Boney M.
1978|Terciopelo y fuego|The Falcons
1979|It's Downtown|New Trolls
1979|One Chain|Santana
1979|Acordes|Pecos
1979|Y.M.C.A.|Village People
1979|El amor de mi vida|Camilo Sesto
1979|Da Ya Think I'm Sexy?|Rod Stewart
1979|Too Much Heaven|Bee Gees
1979|Una historia|Triana
1979|Tragedy|Bee Gees
1979|Chiquitita|ABBA
1979|Born To Be Alive|Patrick Hernandez
1979|Quién será|Camilo Sesto
1979|Super, Superman|Miguel Bosé
1979|Gloria|Umberto Tozzi
1979|Soy un corazón tendido al sol|Víctor Manuel
1979|Me llamas|José Luis Perales
1979|No lastimes más|Rocío Dúrcal
1979|Lady Writer|Dire Straits
1979|Agapimú|Ana Belén
1979|Me vuelve loco|Tequila
1979|Sin amor|Iván
1980|Man Gave Names To All The Animals|Bob Dylan
1980|La culpa ha sido mía|Camilo Sesto
1980|Háblame de ti|Pecos
1980|Como yo te amo|Rocío Jurado
1980|Bailad|Red de San Luis
1980|¿Quién puso más?|Víctor Manuel
1980|Memorize Your Number|Leif Garrett
1980|Aire|Pedro Marín
1980|Desde mi libertad|Ana Belén
1980|Desire|Andy Gibb
1980|Morir de amor|Miguel Bosé
1980|Tu frialdad|Triana
1980|Ven|Paolo Salvatore
1980|Hey!|Julio Iglesias
1980|Santa Lucía|Miguel Ríos
1980|Dime que me quieres|Tequila
1980|Can't Stop The Music|Village People
1980|Te amaré|Miguel Bosé
1980|Shandi|Kiss
1980|Emotional Rescue|The Rolling Stones
1980|My Turn To Love You|Eddy Grant
1980|Xanadu|Olivia Newton-John
1980|Lloras|Don McLean
1980|Woman In Love|Barbra Streisand
1980|Perdóname|Camilo Sesto
1980|Don't Stand So Close To Me|The Police
1981|Querer y perder|Dyango
1981|(Just Like) Starting Over|John Lennon
1981|Qué será|Ana Belén
1981|Señor|Pecos
1981|Lady|Kenny Rogers
1981|Another One Bites the Dust|Queen
1981|No llores por mí Argentina|Paloma San Basilio
1981|Johnny and Mary|Robert Palmer
1981|Las chicas son guerreras|Coz
1981|No me hables|Juan Pardo
1981|Everybody's Got To Learn Sometime|The Korgis
1981|Te quiero tanto|Iván
1981|The Best of Times|Styx
1981|Te quiero|José Luis Perales
1981|Amar es algo más|José Luis Rodríguez "El Puma"
1981|Rapture|Blondie
1981|I Surrender|Rainbow
1981|Caperucita feroz|Orquesta Mondragón
1981|Something 'Bout You Baby I Like|Status Quo
1981|Looking For Clues|Robert Palmer
1981|Jugando a vivir|Miguel Ríos
1981|Una noche de amor desesperada|Triana
1981|De niña a mujer|Julio Iglesias
1981|Hands Up|Ottawan
1981|No hago otra cosa que pensar en ti|Joan Manuel Serrat
1981|Bette Davis Eyes|Kim Carnes
1981|Pavo real|José Luis Rodríguez "El Puma"
1981|Ma quale idea|Pino D'Angiò
1981|Tú, sólo tú|Bertín Osborne
1981|El baile de los pajaritos|María Jesús
1981|Start Me Up|The Rolling Stones
1981|Hold On Tight|Electric Light Orchestra
1981|Salta!|Tequila
1981|Márchate ya|Miguel Bosé
1981|Por favor no me ignores|Camilo Sesto
1981|Juntos|Paloma San Basilio
1981|Champú de huevo|Tino Casal
1982|No puedo enamorarme de ti|Antonio Flores
1982|Va a estallar el obús|Obús
1982|We Kill The World|Boney M.
1982|Latino|Francisco
1982|Tonight I'm Yours|Rod Stewart
1982|Si la vieras con mis ojos|Dyango
1982|Que no lastimen tu corazón|Pecos
1982|On My Own|Nikka Costa
1982|Souvenir|Orchestral Manoeuvres in the Dark
1982|Como una ola|Rocío Jurado
1982|Frente al amor|María Jiménez
1982|Some Folks|Street Boys
1982|One of Us|ABBA
1982|La ladrona|Paolo Salvatore
1982|Los rockeros van al infierno|Barón Rojo
1982|A la porra la sartén|Carmín
1982|Bésame tonta|Orquesta Mondragón
1982|Me colé en una fiesta|Mecano
1982|Él|Lucía
1982|Bienvenidos|Miguel Ríos
1982|Ebony and Ivory|Paul McCartney con Stevie Wonder
1982|Bailando|Alaska y los Pegamoides
1982|Me estoy volviendo loco|Azul y Negro
1982|Qué dolor|Raffaella Carrà
1982|More than this|Roxy Music
1982|Tú y yo|Emmanuel
1982|Un toque de locura|José Luis Rodríguez "El Puma"
1982|Just An Illusion|Imagination
1982|Las Leandras|Luis Cobos
1982|¡Que tire la toalla!|Leño
1982|Felicidad|Al Bano con Romina Power
1982|Dos enamorados|Pedro Marín
1982|Hay que ver|Juan Pardo
1982|Maquillaje|Mecano
1982|No sucederá más|Claudia Mori y Adriano Celentano
1982|Eye of The Tiger|Survivor
1982|Love Is In Control|Donna Summer
1982|El blues del autobús|Miguel Ríos
1982|Dueño de nada|José Luis Rodríguez "El Puma"
1982|Abrázame|Bertín Osborne
1982|Por amor|José Luis Perales
1982|No me vuelvo a enamorar|Julio Iglesias
1982|Can't Take My Eyes Off You|Boys Town Gang
1982|No aguanto más|Luz Casal
1982|Amor de hombre|Mocedades
1982|It's Raining Again|Supertramp
1982|Music and Lights|Imagination
1982|Bravo muchachos|Miguel Bosé
1983|Tu cadena|Francisco
1983|Devuélveme mi libertad|Camilo Sesto
1983|Pass The Dutchie|Musical Youth
1983|Y ¿cómo es él?|José Luis Perales
1983|The Girl Is Mine|Michael Jackson con Paul McCartney
1983|La noche|Azul y Negro
1983|Mirror Man|The Human League
1983|Eres tú|Luz Casal
1983|Lies|Thompson Twins
1983|El barón del bidé|La Trinca
1983|Billie Jean|Michael Jackson
1983|Desire|Future World Orchestra
1983|Embrujada|Tino Casal
1983|You Are A Danger|Gary Low
1983|Por volverte a ver|Dyango
1983|Genetic Engineering|Orchestral Manoeuvres in the Dark
1983|Un paso adelante|Emilio José
1983|La noche no es para mí|Video
1983|Let's Dance|David Bowie
1983|Fame|Irene Cara
1983|Baila conmigo|Rita Lee y Roberto
1983|No tengo tiempo|Azul y Negro
1983|Mi mundo, tú|Camilo Sesto
1983|Last Night A DJ Saved My Life|Indeep
1983|El rock de una noche de verano|Miguel Ríos
1983|Volveré|Chiquetete
1983|Moonlight Shadow|Mike Oldfield
1983|Baby Jane|Rod Stewart
1983|Every Breath You Take|The Police
1983|She Works Hard for the Money|Donna Summer
1983|Cada loco con su tema|Joan Manuel Serrat
1983|Mamma Maria|Ricchi e Poveri
1983|Dolce Vita|Ryan Paris
1983|True|Spandau Ballet
1983|La fiesta nacional|Mecano
1983|No estás sola|Miguel Ríos
1983|Maniac|Michael Sembello
1983|Wrapped Around Your Finger|The Police
1983|The Woman In You|Bee Gees
1983|Scotland The Brave|Louis Clark
1983|Víctimas del desamor|Video
1983|Caballo de batalla|Juan Pardo
1983|Quién piensa en ti|Gonzalo
1983|Karma Chameleon|Culture Club
1983|Tiempo de amor|Danza Invisible
1983|Se puede decir|Platino
1984|Decídete|Luis Miguel
1984|Undercover of the Night|The Rolling Stones
1984|Conspiración|Olé Olé
1984|Transparente maniquí|RH+
1984|Union of The Snake|Duran Duran
1984|Thriller|Michael Jackson
1984|Vuelve|Gonzalo
1984|Amor de mujer|Camilo Sesto
1984|El pistolero|Pistones
1984|París latino|Bandolero
1984|Nobody Told Me|John Lennon
1984|Obsesión|Platino
1984|Radio Ga Ga|Queen
1984|Eterna melodía|Bertín Osborne
1984|Mangas cortas|Los Elegantes
1984|No me puedes dejar así|Luis Miguel
1984|Ali Shuffle|Camaro's Gang
1984|Running With The Night|Lionel Richie
1984|Adrenalina|Olé Olé
1984|Lobo hombre en París|La Unión
1984|El hombre lobo|Azul y Negro
1984|Los ojos del gato|Luz Casal
1984|Lady, Lady|Bravo
1984|Pánico en el Edén|Tino Casal
1984|Esta noche me quiero descolgar|Trupita
1984|Una de dos|Luis Eduardo Aute
1984|Piel de terciopelo|Pato de Goma
1984|Noche de San Juan|Bertín Osborne
1984|Si tú los vieras|Pecos
1984|Joanna|Kool & the Gang
1984|Cerca de ti|Los Elegantes
1984|Infatuation|Rod Stewart
1984|La colegiala|Gary Low
1984|Only When You Leave|Spandau Ballet
1984|State of Shock|The Jacksons con Mick Jagger
1984|Fotonovela|Iván
1984|Desidia|Objetivo Birmania
1984|All of You|Julio Iglesias con Diana Ross
1984|Juegos de amor|Diseño
1984|Send Me An Angel|Real Life
1984|Suzanne|The Art Company
1984|Tentación|José Luis Perales
1984|I Just Called to Say I Love You|Stevie Wonder
1984|Blue Jean|David Bowie
1984|Esta cobardía|Chiquetete
1984|Arturo|Cadillac
1984|Sildavia|La Unión
1984|Why?|Bronski Beat
1984|Todo a pulmón|Miguel Ríos
1985|Cómo pudiste hacerme esto a mí|Alaska y Dinarama
1985|No te aguanto más|Objetivo Birmania
1985|Voy a mil|Olé Olé
1985|Tú no tienes razón|Luis Miguel
1985|Ninna|Juan Pardo
1985|Arte moderno|La Mode
1985|Amante bandido|Miguel Bosé
1985|Lay Your Hands On Me|Thompson Twins
1985|Fresh|Kool & the Gang
1985|Just Another Night|Mick Jagger
1985|Let's Talk About Me|The Alan Parsons Project
1985|Ni tú ni nadie|Alaska y Dinarama
1985|Cabaret|La Unión
1985|Qué peligro tiene|Juan Pardo
1985|Números rojos|Azul y Negro
1985|El africano|Georgie Dann
1985|Tarzan Boy|Baltimora
1985|Material Girl|Madonna
1985|Baila|Iván
1985|Estamos desesperados|Ramoncín
1985|We Are the World|USA for Africa
1985|Agradecido|Rosendo
1985|How Much|Gary Low
1985|Amanda|Paolo Salvatore
1985|A View To A Kill|Duran Duran
1985|If You Love Somebody Set Them Free|Sting
1985|Live is Life|Opus
1985|You Can Win If You Want|Modern Talking
1985|Baila para mí|Objetivo Birmania
1985|Venezia|Hombres G
1985|Angel|Madonna
1985|There Must Be an Angel (Playing with My Heart)|Eurythmics
1985|The Lady Don't Mind|Talking Heads
1985|Part Time Lover|Stevie Wonder
1985|We Don't Need Another Hero|Tina Turner
1985|Into The Groove|Madonna
1985|Dancing In The Street|Mick Jagger y David Bowie
1985|Breakthoven|Barón Rojo
1985|Woodie Boogie|Baltimora
1985|Una noche sin ti|Ana Curra
1985|Alive & Kicking|Simple Minds
1985|Grité una noche|Nacha Pop
1985|El sur también existe|Joan Manuel Serrat
1986|Nikita|Elton John
1986|Dejad que las niñas se acerquen a mí|Hombres G
1986|Que te quiero|Katrina & the Waves
1986|Jenny, Don't You Lose Heart|Bruce Springsteen
1986|Rufino|Luz Casal
1986|El imperio contraataca|Los Nikis
1986|That's What Friends Are For|Dionne Warwick
1986|Say You, Say Me|Lionel Richie
1986|Lili Marlen|Olé Olé
1986|West End Girls|Pet Shop Boys
1986|El tonto Simón|Radio Futura
1986|When The Going Gets Tough, The Tough Get Going|Billy Ocean
1986|Si tú eres mi hombre y yo tu mujer|Jennifer Rush
1986|The Captain of Her Heart|Double
1986|Al calor del amor en un bar|Gabinete Caligari
1986|Love Missile F1-11|Sigue Sigue Sputnik
1986|Broken Wings|Mr. Mister
1986|Harlem Shuffle|The Rolling Stones
1986|Living In Another World|Talk Talk
1986|This Is My Life|Eartha Kitt
1986|Marta tiene un marcapasos|Hombres G
1986|La Puerta de Alcalá|Ana Belén y Víctor Manuel
1986|Bailando sin salir de casa|Olé Olé
1986|Rock Me Amadeus|Falco
1986|A Kind of Magic|Queen
1986|Te esperaré|Agustín Pantoja
1986|El tomavistas|Paolo Salvatore
1986|Nena|Miguel Bosé
1986|Right Between The Eyes|Wax
1986|Ay qué pesado|Mecano
1986|Dancing In Paris|Angel
1986|Hey, mademoiselle|Iván
1986|Easy Lady|Spagna
1986|Atlantis is Calling|Modern Talking
1986|Baila baila|La Década Prodigiosa
1986|When Tomorrow Comes|Eurythmics
1986|Papa Don't Preach|Madonna
1986|Amapola, bésame|Miguel Bosé
1986|Dancing On The Ceiling|Lionel Richie
1986|Holiday Rap|MC Miker G & DJ Sven
1986|Typical Male|Tina Turner
1986|Cruz de navajas|Mecano
1986|The Lady In Red|Chris de Burgh
1986|A quién le importa|Alaska y Dinarama
1986|El ruido de fondo|Miguel Ríos
1986|Wild, Wild Life|Talking Heads
1986|Stuck With You|Huey Lewis & The News
1986|Geronimo's Cadillac|Modern Talking
1987|Quiero beber hasta perder el control|Los Secretos
1987|Through the Barricades|Spandau Ballet
1987|Notorious|Duran Duran
1987|One Love To Give|Stephanie
1987|Dos corazones y un destino|Bertín Osborne
1987|Two People|Tina Turner
1987|Me cuesta tanto olvidarte|Mecano
1987|The Final Countdown|Europe
1987|Suburbia|Pet Shop Boys
1987|City Lights|William Pitt
1987|No puedo evitar pensar en ti|Duncan Dhu
1987|Walk Like An Egyptian|The Bangles
1987|Shake You Down|Gregory Abbott
1987|C'est la vie|Robbie Nevil
1987|Como un susurro|Ramoncín
1987|37 grados|Radio Futura
1987|Call Me|Spagna
1987|The Right Thing|Simply Red
1987|With or Without You|U2
1987|Day In, Day Out|David Bowie
1987|Yo tengo una mujer tremenda|Paolo Salvatore
1987|Corazón de neón|Orquesta Mondragón
1987|Contra el viento|Agustín Pantoja
1987|Cuatro mexicanos|Cuentos Chinos
1987|In The Army Now|Status Quo
1987|Jardín de rosas|Duncan Dhu
1987|Sola (con un desconocido)|Olé Olé
1987|Voyage voyage|Desireless
1987|Cuerpos calientes|Ramoncín
1987|América Latina|La Década Prodigiosa
1987|Ellos las prefieren gordas|Orquesta Mondragón
1987|Nothing's Gonna Stop Me Now|Samantha Fox
1987|It's A Sin|Pet Shop Boys
1987|No, no, no|Hombres G
1987|Who's That Girl|Madonna
1987|Balla, balla|Francesco Napoli
1987|La Bamba|Los Lobos
1987|Boys (Summertime Love)|Sabrina
1987|Bad|Michael Jackson
1987|Learning To Fly|Pink Floyd
1987|What Have I Done To Deserve This|Pet Shop Boys con Dusty Springfield
1987|Alien divino|Germán Copini
1987|Never Gonna Give You Up|Rick Astley
1987|Brilliant Disguise|Bruce Springsteen
1987|La sangre de tu tristeza|Gabinete Caligari
1987|Faith|George Michael
1988|Is This Love|Whitesnake
1988|Unchain My Heart|Joe Cocker
1988|We'll Be Together|Sting
1988|Fantástico amor|Eros Ramazzotti
1988|Never Can Say Goodbye|The Communards
1988|Como un lobo|Miguel Bosé
1988|Secretos|Olé Olé
1988|En algún lugar|Duncan Dhu
1988|Always On My Mind|Pet Shop Boys
1988|GTO|Sinitta
1988|Wonderful Life|Black
1988|Una fiesta especial|La Década Prodigiosa
1988|Camino Soria|Gabinete Caligari
1988|Serás mi cómplice|Cómplices
1988|Sign Your Name|Terence Trent D'Arby
1988|Father Figure|George Michael
1988|Flor de verano|Mango
1988|Together Forever|Rick Astley
1988|A Woman Loves A Man|Joe Cocker
1988|Nutbush City Limits|Tina Turner
1988|Englishman In New York|Sting
1988|Eloise|Tino Casal
1988|Corazón infame|Miguel Bosé
1988|Heart|Pet Shop Boys
1988|Diálogo|Eros Ramazzotti
1988|Una calle de París|Duncan Dhu
1988|Gimme Hope Jo'anna|Eddy Grant
1988|Suite nupcial|Gabinete Caligari
1988|My Love|Julio Iglesias con Stevie Wonder
1988|¡Chas! Y aparezco a tu lado|Álex y Christina
1988|Ya no danzo al son de los tambores|El Último de la Fila
1988|Ayúdame (no soy un héroe)|Ramoncín
1988|La madre|Víctor Manuel
1988|Si no te tengo a ti|Hombres G
1988|No hay marcha en Nueva York|Mecano
1988|Supernatural|Olé Olé
1988|Yeke Yeke|Mory Kante
1988|Perfect|Fairground Attraction
1988|Be Gentle|B.V.S.M.P.
1988|The Twist|The Fat Boys
1988|Im nin'alu|Ofra Haza
1988|Suéltate el pelo|Hombres G
1988|Cross My Heart|Eighth Wonder
1988|Domino Dancing|Pet Shop Boys
1988|Desire|U2
1988|Bad Medicine|Bon Jovi
1988|Asimbonanga|Johnny Clegg & Savuka
1988|Nothing's Gonna Change My Love For You|Glenn Medeiros
1988|Don't Worry Be Happy|Bobby McFerrin
1988|Vas a enloquecer|La Década Prodigiosa
1989|Bajo la luz de la luna|Los Rebeldes
1989|Entre tú y yo|El Norte
1989|Por las noches|Los Ronaldos
1989|Nada sin ti|Eros Ramazzotti
1989|Teardrops|Womack & Womack
1989|Left To My Own Devices|Pet Shop Boys
1989|Take Me To Your Heart|Rick Astley
1989|Baby Don't Forget My Number|Milli Vanilli
1989|Vivir al Este del Edén|La Unión
1989|A este lado de la carretera|Danza Invisible
1989|Mujer contra mujer|Mecano
1989|Adiós papá|Los Ronaldos
1989|She Drives Me Crazy|Fine Young Cannibals
1989|Quiero ser como tú|Rey Lui
1989|Mil calles llevan hacia ti|La Guardia
1989|Like A Prayer|Madonna
1989|You Got It|Roy Orbison
1989|Flor venenosa|Héroes del Silencio
1989|Help!|Bananarama
1989|Mi novio es un zombi|Alaska y Dinarama
1989|Eternal Flame|The Bangles
1989|The Sound of C|Confetti's
1989|Más y más|La Unión
1989|Lullaby|The Cure
1989|Te dejé marchar|Luz Casal
1989|The Look|Roxette
1989|I Want It All|Queen
1989|My Brave Face|Paul McCartney
1989|Aquí no hay playa|The Refrescos
1989|Good Thing|Fine Young Cannibals
1989|Batdance|Prince
1989|Chico, tienes que cuidarte|Hombres G
1989|I Wanna Dance|Orquesta Mondragón
1989|Lambada|Kaoma
1989|Locomía|Locomía
1989|Los amigos de mis amigas son mis amigos|Objetivo Birmania
1989|Toro mecánico|Dinamita pa los Pollos
1989|Maracaibo|La Unión
1989|Losing My Mind|Liza Minnelli
1989|Mixed Emotions|The Rolling Stones
1989|Quiero un camión|Loquillo y los Trogloditas
1989|El souvenir|Álex y Christina
1989|Cuélate en mi música|La Década Prodigiosa
1989|Don't Wanna Lose You|Gloria Estefan
1990|Voy a pasármelo bien|Hombres G
1990|Sólo se vive una vez|Gabinete Caligari
1990|Another Day In Paradise|Phil Collins
1990|Girl I'm Gonna Miss You|Milli Vanilli
1990|Right Here Waiting|Richard Marx
1990|All Around The World|Lisa Stansfield
1990|Landslide of Love|Transvision Vamp
1990|Words|The Christians
1990|I Feel The Earth Move|Martika
1990|Nacido para volar|La Frontera
1990|No me importa nada|Luz Casal
1990|Rozando la eternidad|Duncan Dhu
1990|Can't Shake The Feeling|Big Fun
1990|Get Up!|Technotronic
1990|You've Got It (The Right Stuff)|New Kids on the Block
1990|Nothing Compares 2 U|Sinéad O'Connor
1990|Enjoy the Silence|Depeche Mode
1990|Live Together|Lisa Stansfield
1990|Cosas de la edad|Modestia Aparte
1990|Veneno en la piel|Radio Futura
1990|Vogue|Madonna
1990|Mía|Los Rebeldes
1990|Canta por mí|El Último de la Fila
1990|No Problem|Los Inhumanos
1990|Si bastasen un par de canciones|Eros Ramazzotti
1990|The Power|Snap!
1990|Soldados del amor|Olé Olé
1990|La abuela|Wilfred y la Ganga
1990|Ya no me engañas|Los Ronaldos
1990|Corazón de tiza|Radio Futura
1990|Step By Step|New Kids on the Block
1990|Es por tu amor|Modestia Aparte
1990|Los chicos no lloran|Miguel Bosé
1990|I Can't Stand It|Twenty 4 Seven
1990|U Can't Touch This|MC Hammer
1990|Rosa gris|Duncan Dhu
1990|Sacrifice|Elton John
1990|Ooops Up|Snap!
1990|Praying for Time|George Michael
1990|Canciones lejanas|Eros Ramazzotti
1990|Los tejados|Cómplices
1990|Blaze of Glory|Jon Bon Jovi
1990|Suicide Blonde|INXS
1990|It Must Have Been Love|Roxette
1990|Espaldas mojadas|Tam Tam Go!
1990|Acércate y bésame|La Trampa
1990|Fueron los celos|La Unión
1990|I've Been Thinking About You|Londonbeat
1990|I'm Your Baby Tonight|Whitney Houston
1991|You Gotta Love Someone|Elton John
1991|Have You Seen Her|MC Hammer
1991|Entre dos tierras|Héroes del Silencio
1991|Are You Dreaming?|Twenty 4 Seven
1991|Freedom! '90|George Michael
1991|Rita|Hombres G
1991|Sadeness (Part I)|Enigma
1991|Ice Ice Baby|Vanilla Ice
1991|Este payo|Tam Tam Go!
1991|Volver a casa|La Trampa
1991|Innuendo|Queen
1991|Ella es un volcán|La Unión
1991|Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory
1991|All The Man That I Need|Whitney Houston
1991|Coming Out of The Dark|Gloria Estefan
1991|Maldito duende|Héroes del Silencio
1991|Pray|MC Hammer
1991|Cuidado con Paloma|Emilio Aragón
1991|Gente impresentable|Celtas Cortos
1991|Joyride|Roxette
1991|Y cómo te mueves|Modestia Aparte
1991|All Together Now|The Farm
1991|Bailar pegados|Sergio Dalma
1991|Llueve en mi corazón|Tennessee
1991|Dámelo ya|La Unión
1991|Let There Be Love|Simple Minds
1991|Chiquilla|Seguridad Social
1991|Locovox|Locomía
1991|El 7 de septiembre|Mecano
1991|Palabras de fuego|La Frontera
1991|Despertar|Héroes del Silencio
1991|The One and Only|Chesney Hawkes
1991|El amoto|No Me Pises Que Llevo Chanclas
1991|Gypsy Woman (She's Homeless)|Crystal Waters
1991|Mundo de cristal|Duncan Dhu
1991|Hombres|Loquillo y los Trogloditas
1991|Shiny Happy People|R.E.M.
1991|You Could Be Mine|Guns N' Roses
1991|Galilea|Sergio Dalma
1991|El peón del rey de negras|Mecano
1991|(Everything I Do) I Do It For You|Bryan Adams
1991|Calling Elvis|Dire Straits
1991|Pisando fuerte|Alejandro Sanz
1991|Nos queda la noche|El Golpe
1991|Don't Cry|Guns N' Roses
1991|La casa azul|Duncan Dhu
1991|Naturaleza muerta|Mecano
1991|Y no amanece|Los Secretos
1991|Something Got Me Started|Simply Red
1991|La deuda de la mentira|Danza Invisible
1991|Cuando duermes|Cómplices
1992|Black or White|Michael Jackson
1992|Licencia para bailar|La Década Prodigiosa
1992|El ritmo del mar|Celtas Cortos
1992|La vida todavía|Eros Ramazzotti
1992|Can't Stop This Thing We Started|Bryan Adams
1992|No Son of Mine|Genesis
1992|Un pedazo de cielo|Luz Casal
1992|Se le apagó la luz|Alejandro Sanz
1992|Martika's Kitchen|Martika
1992|Dalai Lama|Mecano
1992|Verdad que sería estupendo|Cómplices
1992|Stars|Simply Red
1992|Goodnight Girl|Wet Wet Wet
1992|Smells Like Teen Spirit|Nirvana
1992|Llovió|Presuntos Implicados
1992|20 de abril|Celtas Cortos
1992|El canto de la sirena|Los Limones
1992|Remember The Time|Michael Jackson
1992|Bonito es|Los Sencillos
1992|Piensa en mí|Luz Casal
1992|One|U2
1992|Lo que fui es lo que soy|Alejandro Sanz
1992|Human Touch|Bruce Springsteen
1992|Amor fugaz|La Unión
1992|María|Modestia Aparte
1992|Ave Lucía|Sergio Dalma
1992|Let's Get Rocked|Def Leppard
1992|Better Days|Bruce Springsteen
1992|Cuéntame un cuento|Celtas Cortos
1992|Al lado de ti|La Trampa
1992|Por verte feliz|Terapia Nacional
1992|Dame tu amistad|Tennessee
1992|In The Closet|Michael Jackson
1992|Una rosa es una rosa|Mecano
1992|The One|Elton John
1992|Weather With You|Crowded House
1992|Es por ti|Luz Casal
1992|Historias de amor|OBK
1992|Jam|Michael Jackson
1992|La vida empieza hoy|Sergio Dalma
1992|El fallo positivo|Mecano
1992|Otro día más sin verte|Jon Secada
1992|¡¡Ya está bien!!|Celtas Cortos
1992|How Do You Do!|Roxette
1992|Humpin' Around|Bobby Brown
1992|Juegos de amor|Cabaret Pop
1992|Achy Breaky Heart|Billy Ray Cyrus
1992|Erotica|Madonna
1992|Mía|Platón
1992|Drive|R.E.M.
1992|A un minuto de ti|Mikel Erentxun
1993|Heal The World|Michael Jackson
1993|No Ordinary Love|Sade
1993|Keep The Faith|Bon Jovi
1993|I Will Always Love You|Whitney Houston
1993|Baby Don't Cry|INXS
1993|Piel sobre piel|Tam Tam Go!
1993|No te rindas|La Trampa
1993|Solo por un día|Valera
1993|Have You Ever Needed Someone So Bad|Def Leppard
1993|El sitio de mi recreo|Antonio Vega
1993|Rastros de ti|Cabaret Pop
1993|Hope of Deliverance|Paul McCartney
1993|I Feel You|Depeche Mode
1993|El que canta su mal espanta|El Último de la Fila
1993|If I Ever Lose My Faith In You|Sting
1993|Esta luz nunca se apagará|Mikel Erentxun
1993|Bed of Roses|Bon Jovi
1993|Cosas de la vida|Eros Ramazzotti
1993|Salome|U2
1993|De ley|Rosario Flores
1993|Si tú no vuelves|Miguel Bosé
1993|Ordinary World|Duran Duran
1993|Si tú me miras|Alejandro Sanz
1993|Nuestros nombres|Héroes del Silencio
1993|Livin' On The Edge|Aerosmith
1993|Your Latest Trick|Dire Straits
1993|All That She Wants|Ace of Base
1993|Informer|Snow
1993|Dicen|OBK
1993|Fields of Gold|Sting
1993|Mi amiga mala suerte|Los Secretos
1993|Mi tierra|Gloria Estefan
1993|(I Can't Help) Falling In Love With You|UB40
1993|Sin documentos|Los Rodríguez
1993|El hombre de negro|Loquillo y los Trogloditas
1993|Numb|U2
1993|Quiero tener tu presencia|Seguridad Social
1993|Ella|Viceversa
1993|Como un burro amarrado en la puerta del baile|El Último de la Fila
1993|Cantaloop (Flip Fantasia)|Us3
1993|What's Up?|4 Non Blondes
1993|Otra como tú|Eros Ramazzotti
1993|La herida|Héroes del Silencio
1993|The River of Dreams|Billy Joel
1993|Tocar madera|Manolo Tena
1993|Higher Ground|UB40
1993|El orden del mundo|Danza Invisible
1993|Go West|Pet Shop Boys
1993|Both Sides of The Story|Phil Collins
1993|Cryin'|Aerosmith
1993|Boom! Shake The Room|DJ Jazzy Jeff & The Fresh Prince
1994|Un amigo de verdad|Viceversa
1994|Me haces tanto bien|Amistades Peligrosas
1994|Please Forgive Me|Bryan Adams
1994|Tranquilo majete|Celtas Cortos
1994|The Gift|INXS
1994|Ain't It Fun|Guns N' Roses
1994|Echar a volar|David Santisteban
1994|Sólo por ti|Sergio Dalma
1994|You Owe It All To Me|Texas
1994|Demasiado corazón|Willy DeVille
1994|Dirty Dawg|New Kids on the Block
1994|Si es tan sólo amor|Revólver
1994|Te comería el corazón|Miguel Bosé
1994|Amazing|Aerosmith
1994|Streets of Philadelphia|Bruce Springsteen
1994|Casi nunca bailáis|Amistades Peligrosas
1994|Breathe Again|Toni Braxton
1994|Madera de colleja|Celtas Cortos
1994|La casa de los sueños|La Unión
1994|Mr. Jones|Counting Crows
1994|The Most Beautiful Girl In The World|Prince
1994|Take It Back|Pink Floyd
1994|You've Got To Live A Little|Texas
1994|Sleeping In My Car|Roxette
1994|Without You|Mariah Carey
1994|Elixir de juventud|Antonio Vega
1994|Dentro de ti|Revólver
1994|Baby I Love Your Way|Big Mountain
1994|What Do You Want From Me|Pink Floyd
1994|La soledad|Laura Pausini
1994|El canario|No Me Pises Que Llevo Chanclas
1994|Vivir sin aire|Maná
1994|Señor Matanza|Mano Negra
1994|Somos el futuro|Siete 7 Black
1994|Capricornio|Duncan Dhu
1994|Crazy|Aerosmith
1994|Don't Turn Around|Ace of Base
1994|Las palabras del amor|Presuntos Implicados
1994|Love Is Strong|The Rolling Stones
1994|I Swear|All-4-One
1994|Love Is All Around|Wet Wet Wet
1994|Let It Go|Prince
1994|Crash! Boom! Bang!|Roxette
1994|Word Up|Gun
1994|Se fue|Laura Pausini
1994|7 Seconds|Youssou N'Dour con Neneh Cherry
1994|Circle of Life|Carmen Twillie
1994|Always|Bon Jovi
1994|Summer In The City|Joe Cocker
1994|What's The Frequency, Kenneth?|R.E.M.
1994|When We Dance|Sting
1994|Amores extraños|Laura Pausini
1994|Estoy aquí|Rosario Flores
1995|About A Girl|Nirvana
1995|Hold Me, Thrill Me, Kiss Me, Kill Me|U2
1995|Take A Bow|Madonna
1995|Blind Man|Aerosmith
1995|Zombie|The Cranberries
1995|Siete vidas|Antonio Flores
1995|Bang and Blame|R.E.M.
1995|A Conspiracy|The Black Crowes
1995|Comerranas|Seguridad Social
1995|Here Comes The Hotstepper|Ini Kamoze
1995|Believe|Elton John
1995|Murder Incorporated|Bruce Springsteen
1995|No More "I Love You's"|Annie Lennox
1995|Someday I'll Be Saturday Night|Bon Jovi
1995|No va más|Revólver
1995|The Man Who Sold The World|Nirvana
1995|Ruido|Joaquín Sabina
1995|Secret Garden|Bruce Springsteen
1995|A un perro flaco|Juan Perro
1995|Back For Good|Take That
1995|La fuerza del corazón|Alejandro Sanz
1995|Everlasting Love|Gloria Estefan
1995|Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John
1995|Scream|Michael Jackson
1995|Have You Ever Really Loved A Woman?|Bryan Adams
1995|This Ain't A Love Song|Bon Jovi
1995|Milonga del marinero y el capitán|Los Rodríguez
1995|Mishale|Andru Donalds
1995|Entre mis recuerdos|Luz Casal
1995|Can't Cry Anymore|Sheryl Crow
1995|Mi razón de ser|OBK
1995|En la selva|Juan Perro
1995|Mi soledad y yo|Alejandro Sanz
1995|Scatman's World|Scatman John
1995|Sin llaves|El Último de la Fila
1995|Shy Guy|Diana King
1995|Iberia sumergida|Héroes del Silencio
1995|Aquí no podemos hacerlo|Los Rodríguez
1995|Rock and Roll Is Dead|Lenny Kravitz
1995|You Are Not Alone|Michael Jackson
1995|Besaré el suelo|Luz Casal
1995|Something For The Pain|Bon Jovi
1995|Fairground|Simply Red
1995|No despertaré|Sergio Dalma
1995|Problema|Ketama
1995|Las mentiras del viento|Manolo Tena
1995|Pedir tu mano|El Último de la Fila
1995|Más allá|Gloria Estefan
1995|Heaven For Everyone|Queen
1996|Jesus To A Child|George Michael
1996|La chispa adecuada|Héroes del Silencio
1996|Lo eres todo|Luz Casal
1996|Earth Song|Michael Jackson
1996|Exhale (Shoop Shoop)|Whitney Houston
1996|Nirvana|Elbosco
1996|You'll See|Madonna
1996|Wonderwall|Oasis
1996|Quiero morir en tu veneno|Alejandro Sanz
1996|Suelta las riendas de mi corazón|Mikel Erentxun
1996|Missing|Everything but the Girl
1996|The Universal|Blur
1996|Flor de Lis|Ketama
1996|How Deep Is Your Love|Take That
1996|Children|Robert Miles
1996|Me quedaré solo|Amistades Peligrosas
1996|Negrita|La Unión
1996|Let Your Soul Be Your Pilot|Sting
1996|Darling Pretty|Mark Knopfler
1996|Fastlove|George Michael
1996|La cosa más bella|Eros Ramazzotti
1996|These Days|Bon Jovi
1996|Reach|Gloria Estefan
1996|No nos podrán parar|Celtas Cortos
1996|Salvation|The Cranberries
1996|María|Ricky Martin
1996|Lemon Tree|Fool's Garden
1996|Mucho mejor|Los Rodríguez
1996|The Only Thing That Looks Good On Me Is You|Bryan Adams
1996|Until It Sleeps|Metallica
1996|Contigo|Joaquín Sabina
1996|A sudar|Danza Invisible
1996|El talismán|Rosana
1996|Ironic|Alanis Morissette
1996|Estrella gemela|Eros Ramazzotti
1996|Killing Me Softly|Fugees
1996|Lo echamos a suertes|Ella Baila Sola
1996|Dame|Luis Miguel
1996|Duro de pelar|Rebeca
1996|Spinning The Wheel|George Michael
1996|El tacto de su piel|Lydia
1996|Woman|Neneh Cherry
1996|Dance Into The Light|Phil Collins
1996|Se a vida é (That's The Way Life Is)|Pet Shop Boys
1996|Inolvidable|Laura Pausini
1996|Wannabe|Spice Girls
1996|Vivimos siempre juntos|Nacho Cano
1996|Sunset Boulevard|Javier Álvarez
1996|Qué bonito|Rosario Flores
1996|Child|Mark Owen
1997|La aurora|Eros Ramazzotti
1997|Mi enfermedad|Los Rodríguez
1997|Este mundo va|Miguel Bosé
1997|Cuando los sapos bailen flamenco|Ella Baila Sola
1997|Y sin embargo|Joaquín Sabina
1997|Salta|Seguridad Social
1997|Don't Speak|No Doubt
1997|Step By Step|Whitney Houston
1997|Cosmic Girl|Jamiroquai
1997|Beetlebum|Blur
1997|Las cosas que vives|Laura Pausini
1997|Say You'll Be There|Spice Girls
1997|Don't Cry For Me Argentina|Madonna
1997|Barrel of A Gun|Depeche Mode
1997|A tu lado|Rosario Flores
1997|Discothèque|U2
1997|Quit Playing Games (With My Heart)|Backstreet Boys
1997|Say What You Want|Texas
1997|Your Woman|White Town
1997|Amores de barra|Ella Baila Sola
1997|Sweet Kisses|Squeezer
1997|Sí, sí... o sí no|David Summers
1997|Moja mi corazón|Marta Sánchez
1997|Grande|Paolo Vallesi con Alejandro Sanz
1997|La suerte que viene y va|Nacho Cano
1997|Song 2|Blur
1997|The Real Thing|Lisa Stansfield
1997|Blood On The Dance Floor|Michael Jackson
1997|Garota nacional|Skank
1997|Frío sin ti|Navajita Plateá
1997|MMMBop|Hanson
1997|Haz turismo|Celtas Cortos
1997|A contratiempo|Ana Torroja
1997|Staring At The Sun|U2
1997|La flaca|Jarabe de Palo
1997|Laura no está|Nek
1997|Cantos de sirena|Inma Serrano
1997|I'll Be Missing You|Puff Daddy
1997|Everybody (Backstreet's Back)|Backstreet Boys
1997|Y, ¿si fuera ella?|Alejandro Sanz
1997|Serenade|Dover
1997|Bitch|Meredith Brooks
1997|Candle In The Wind 1997|Elton John
1997|Salomé|Bunbury
1997|Honey|Mariah Carey
1997|Loco|Andrés Calamaro
1997|Estatua de sal|Ketama
1997|Barbie Girl|Aqua
1997|Anybody Seen My Baby?|The Rolling Stones
1997|Bitter Sweet Symphony|The Verve
1997|Todas las flores|Presuntos Implicados
1998|Corazón partío|Alejandro Sanz
1998|Only When I Sleep|The Corrs
1998|As Long As You Love Me|Backstreet Boys
1998|Raincloud|Lighthouse Family
1998|Nada que perder|Amistades Peligrosas
1998|Desátame|Mónica Naranjo
1998|Angel of Mine|Eternal
1998|Acuarela|Seguridad Social
1998|Come Into My Life|Gala
1998|Together Again|Janet Jackson
1998|Everything's Gonna Be Alright|Sweetbox
1998|Flaca|Andrés Calamaro
1998|My Heart Will Go On|Céline Dion
1998|Torn|Natalie Imbruglia
1998|De qué me sirve llorar|OBK
1998|Frozen|Madonna
1998|¿Quién se acuerda de ti?|Mikel Erentxun
1998|La copa de la vida|Ricky Martin
1998|El club de los humildes|Mecano
1998|Never Ever|All Saints
1998|High|Lighthouse Family
1998|Gettin' Jiggy Wit It|Will Smith
1998|Doctor Jones|Aqua
1998|Pájaros de barro|Manolo García
1998|Corazón prohibido|Gloria Estefan
1998|Gimme Love|Alexia
1998|Save Tonight|Eagle-Eye Cherry
1998|Out of Control|The Rolling Stones
1998|What Can I Do|The Corrs
1998|Gimme Tha Power|Molotov
1998|Ponle sabor|DJ Kun
1998|Train|Undrop
1998|La bomba|Ricky Martin
1998|Happy World|Blue 4 U
1998|Why Can't We Be Friends|Smash Mouth
1998|Horny '98|Mousse T.
1998|Life|Des'ree
1998|Carbón y ramas secas|Manolo García
1998|Oye|Gloria Estefan
1998|Depende|Jarabe de Palo
1998|I Think I'm Paranoid|Garbage
1998|Y quisiera|Ella Baila Sola
1998|Si sé que te tengo a ti|Nek
1998|Soñaré|La Oreja de Van Gogh
1998|Crush|Jennifer Paige
1998|Quiero vender mi pasado|La Rabia del Milenio
1998|On A Day Like Today|Bryan Adams
1998|Thank U|Alanis Morissette
1998|Contigo|Rosana
1998|Outside|George Michael
1998|Believe|Cher
1999|The Sweetest Thing|U2
1999|When You Believe|Mariah Carey & Whitney Houston
1999|Ciega, sordomuda|Shakira
1999|Despídete|Ella Baila Sola
1999|Sad Eyes|Bruce Springsteen
1999|Cuéntame al oído|La Oreja de Van Gogh
1999|Agua|Jarabe de Palo
1999|You Gotta Be|Des'ree
1999|When You're Gone|Bryan Adams con Melanie C
1999|Can't Take My Eyes Off You|Lauryn Hill
1999|Big Big World|Emilia
1999|It's Not Right But It's Okay|Whitney Houston
1999|So Young|The Corrs
1999|Busindre Reel|Hevia
1999|Maria|Blondie
1999|Wish I Could Fly|Roxette
1999|Strong Enough|Cher
1999|Tender|Blur
1999|Promises|The Cranberries
1999|Pura sangre|Jarabe de Palo
1999|Salomé|Chayanne
1999|...Baby One More Time|Britney Spears
1999|Searchin' My Soul|Vonda Shepard
1999|La última carta|Los Cucas
1999|Livin' la vida loca|Ricky Martin
1999|I Want It That Way|Backstreet Boys
1999|Te quiero igual|Andrés Calamaro
1999|Bailamos|Enrique Iglesias
1999|Canned Heat|Jamiroquai
1999|Blue (Da Ba Dee)|Eiffel 65
1999|Mambo No. 5 (A Little Bit of...)|Lou Bega
1999|La Lola|Café Quijano
1999|Wild Wild West|Will Smith
1999|If You Had My Love|Jennifer Lopez
1999|Sometimes|Britney Spears
1999|19 días y 500 noches|Joaquín Sabina
1999|Atrapados en la red|Tam Tam Go!
1999|La buena onda|Moneda Dura
1999|Miénteme|Ketama
1999|Mi confianza|Luz Casal
1999|Cherry Lee|Dover
1999|O tú o ninguna|Luis Miguel
1999|Genie In A Bottle|Christina Aguilera
1999|Heartbreaker|Mariah Carey con Jay-Z
1999|Rhythm Divine|Enrique Iglesias
1999|Gente distinta|Celtas Cortos
2000|Waiting for Tonight|Jennifer Lopez
2000|That's The Way It Is|Céline Dion
2000|(You Drive Me) Crazy|Britney Spears
2000|Radio|The Corrs
2000|Move Your Body|Eiffel 65
2000|The Best of Me|Bryan Adams
2000|Sentir|Luz Casal
2000|Pasarán|Tam Tam Go!
2000|Sex Bomb|Tom Jones
2000|Corazón espinado|Santana con Maná
2000|Llamando a la Tierra|M-Clan
2000|Go Let It Out|Oasis
2000|Cartoon Heroes|Aqua
2000|Quiero un camino|Melón Diesel
2000|What A Girl Wants|Christina Aguilera
2000|The Bad Touch|Bloodhound Gang
2000|Despierta|Miranda Warning
2000|Charla del pescado|Juan Perro
2000|Sobreviviré|Mónica Naranjo
2000|Se me olvidó otra vez|Maná
2000|Tú sigue así|OBK
2000|Bye Bye Bye|*NSYNC
2000|Let's Get Loud|Jennifer Lopez
2000|Entre el mar y una estrella|Thalía
2000|I Will Love Again|Lara Fabian
2000|If Only|Hanson
2000|It's My Life|Bon Jovi
2000|Sueño su boca|Raúl
2000|No me dejes de querer|Gloria Estefan
2000|Maria Maria|Santana
2000|La bomba|King África
2000|Oops!... I Did It Again|Britney Spears
2000|California|Mikel Erentxun
2000|Rayando el sol|Maná
2000|Ya no quiero tu querer|José el Francés
2000|El cielo no entiende|OBK
2000|Breathless|The Corrs
2000|Cuando nadie me ve|Alejandro Sanz
2000|El pozo de Arán|Carlos Núñez
2000|Music|Madonna
2000|Cuídate|La Oreja de Van Gogh
2000|Rock DJ|Robbie Williams
2000|Life Is A Rollercoaster|Ronan Keating
2000|San Pedro|Revólver
2000|Entre tú y mil mares|Laura Pausini
2000|Como Camarón|Estopa
2000|Beautiful Day|U2
2000|Ven conmigo (solamente tú)|Christina Aguilera
2000|Shape of My Heart|Backstreet Boys
2000|Fuego en el fuego|Eros Ramazzotti
2000|Quisiera ser|Alejandro Sanz
2000|París|La Oreja de Van Gogh
2001|She Bangs|Ricky Martin
2001|Don't Tell Me|Madonna
2001|El salmón|Andrés Calamaro
2001|Original Prankster|The Offspring
2001|Cómo repartirnos los amigos|Ella Baila Sola
2001|Amor se paga con amor|Jennifer Lopez
2001|Stan|Eminem con Dido
2001|Cacho a cacho|Estopa
2001|De vuelta y vuelta|Jarabe de Palo
2001|Walking Away|Craig David
2001|Carolina|M-Clan
2001|Here With Me|Dido
2001|Y yo sigo aquí|Paulina Rubio
2001|La playa|La Oreja de Van Gogh
2001|Estaciones|Antonio Vega
2001|El alma al aire|Alejandro Sanz
2001|Eres un canalla|El Canto del Loco
2001|The Centre of The Heart|Roxette
2001|No rompas mi corazón|Coyote Dax
2001|Dos días en la vida|Jarabe de Palo
2001|One Wild Night|Bon Jovi
2001|Yo quiero bailar|Sonia y Selena
2001|Nunca el tiempo es perdido|Manolo García
2001|Maggie despierta|M-Clan
2001|Imitation of Life|R.E.M.
2001|Dile que la quiero|David Civera
2001|Me gustas tú|Manu Chao
2001|Prohibida|Raúl
2001|Out of Reach|Gabrielle
2001|Nada de na|Café Quijano
2001|Vive el verano|Paulina Rubio
2001|Angel|Shaggy
2001|Lady Marmalade|Christina Aguilera, Lil' Kim, Mýa y P!nk
2001|¡Ay, corazón!|Hijas del Sol
2001|Little L|Jamiroquai
2001|Soledad|La Oreja de Van Gogh
2001|19-2000|Gorillaz
2001|Pretending|HIM
2001|Toda|Malú
2001|Cómo quieres que te quiera|Rosario Flores
2001|King George|Dover
2001|Analyse|The Cranberries
2001|Can't Get You Out of My Head|Kylie Minogue
2001|Gente|Presuntos Implicados
2001|You Rock My World|Michael Jackson
2001|Partiendo la pana|Estopa
2001|Suerte|Shakira
2001|Morenamía|Miguel Bosé
2002|Y sólo se me ocurre amarte|Alejandro Sanz
2002|Hoy|Rosana
2002|Fallin'|Alicia Keys
2002|No sé qué me das|Fangoria
2002|Te dejo Madrid|Shakira
2002|La lista de la compra|La Cabra Mecánica y María Jiménez
2002|Overprotected|Britney Spears
2002|A gritos de esperanza|Álex Ubago
2002|Sin ti no soy nada|Amaral
2002|Vino tinto|Estopa
2002|Baila (Sexy Thing)|Zucchero
2002|Son sueños|El Canto del Loco
2002|Moi... Lolita|Alizée
2002|Te esperaré|Antonio Orozco
2002|Lady Blue|Bunbury
2002|Torero|Chayanne
2002|A New Day Has Come|Céline Dion
2002|Europe's Living A Celebration|Rosa
2002|Sin miedo a nada|Álex Ubago con Amaia Montero
2002|One Day In Your Life|Anastacia
2002|Atrévete|Chenoa
2002|Te necesito|Amaral
2002|Ellas|Alejandro Parreño
2002|Ave María|David Bisbal
2002|Sigo intentando|Marta Sánchez
2002|A Dios le pido|Juanes
2002|Que la detengan|David Civera
2002|Aserejé|Las Ketchup
2002|A Little Less Conversation|Elvis Presley con JXL
2002|El aire que me das|David Bustamante
2002|By The Way|Red Hot Chili Peppers
2002|Cruel To Be Kind|Naím Thomas
2002|Lloraré las penas|David Bisbal
2002|Perdona|Tiziano Ferro
2002|Ángel de amor|Maná
2002|Cuando tú vas|Chenoa
2002|Chihuahua|DJ BoBo
2002|Soy yo|Marta Sánchez
2002|The Rising|Bruce Springsteen
2002|Toda la noche en la calle|Amaral
2002|La chica de ayer|Enrique Iglesias
2002|Antihéroe|M-Clan
2002|Baila Casanova|Paulina Rubio
2002|All The Things She Said|t.A.T.u.
2002|Complicated|Avril Lavigne
2002|Es por ti|Juanes
2002|No te rindas|Álex Ubago
2002|Dígale|David Bisbal
2002|Dos hombres y un destino|David Bustamante y Álex Casademunt
2002|69 Punto G|Joaquín Sabina
2003|Electrical Storm|U2
2003|I'm Gonna Getcha Good!|Shania Twain
2003|Morenita|UPA Dance
2003|The Game of Love|Santana con Michelle Branch
2003|Feel|Robbie Williams
2003|Jenny From The Block|Jennifer Lopez
2003|Color esperanza|Diego Torres
2003|Lose Yourself|Eminem
2003|Dilemma|Nelly con Kelly Rowland
2003|Sk8er Boi|Avril Lavigne
2003|No me llames iluso|La Cabra Mecánica
2003|Devuélveme a mi chica|Seguridad Social
2003|Déjame olvidarte|Sergio Dalma
2003|Sámbame|UPA Dance
2003|Dime|Beth
2003|Bring Me To Life|Evanescence
2003|Devuélveme la vida|Antonio Orozco y Malú
2003|Cada vez que estoy sin ti|David DeMaría
2003|Lucifer|OBK
2003|American Life|Madonna
2003|Puedes contar conmigo|La Oreja de Van Gogh
2003|Bonito|Jarabe de Palo
2003|Jaleo|Ricky Martin
2003|No te escaparás|Hombres G
2003|Que corra el aire|Manuel Carrasco
2003|La madre de José|El Canto del Loco
2003|Una emoción para siempre|Eros Ramazzotti
2003|Bye Bye|David Civera
2003|Son de amores|Andy & Lucas
2003|¡Ojú!|Las Niñas
2003|Parando el tiempo|Beth
2003|Crazy In Love|Beyoncé con Jay-Z
2003|20 de enero|La Oreja de Van Gogh
2003|1+1 son 7|Fran Perea
2003|No es lo mismo|Alejandro Sanz
2003|Down|Junior Míguez
2003|El viaje|Antonio Orozco
2003|Yin Yang|Jarabe de Palo
2003|Going Under|Evanescence
2003|Rosas y espinas|David Civera
2003|¡Grita!|Vega
2003|Te necesito|Luis Miguel
2003|Tanto la quería|Andy & Lucas
2003|White Flag|Dido
2003|Rosas|La Oreja de Van Gogh
2003|En tu cruz me clavaste|Chenoa
2003|Bad Day|R.E.M.
2003|La esencia de tu voz|Rosa
2003|Mi corazón|Fran Perea
2003|Aunque no te pueda ver|Álex Ubago
2004|Tequila|Café Quijano
2004|Me Against The Music|Britney Spears con Madonna
2004|Devuélveme el aire|David Bustamante
2004|La costa del silencio|Mägo de Oz
2004|Y en tu ventana|Andy & Lucas
2004|Bulería|David Bisbal
2004|Shut Up|The Black Eyed Peas
2004|Ya nada volverá a ser como antes|El Canto del Loco
2004|Olvídate de mí|Iguana Tango
2004|In The Shadows|The Rasmus
2004|Tardes negras|Tiziano Ferro
2004|Abre tu mente|Merche
2004|Me, Myself and I|Beyoncé
2004|Fuente de energía|Estopa
2004|Hey Ya!|OutKast
2004|Te quise tanto|Paulina Rubio
2004|Dragostea din tei|O-Zone
2004|Left Outside Alone|Anastacia
2004|Retorciendo palabras|Fangoria
2004|Insoportable|El Canto del Loco
2004|Malo|Bebe
2004|Oye el boom|David Bisbal
2004|Duele el amor|Aleks Syntek con Ana Torroja
2004|Quiero ser|Antonio Orozco
2004|Obsesión|Aventura
2004|Hablando en plata|Melendi
2004|Summer Sunshine|The Corrs
2004|Cuanto antes|Álex Ubago
2004|Maria Caipirinha|Carlinhos Brown
2004|Pastillas de freno|Estopa
2004|Dale Don Dale|Don Omar
2004|Sick and Tired|Anastacia
2004|Miro la vida pasar|Fangoria
2004|Camina y ven|David Bisbal
2004|Valió la pena|Marc Anthony
2004|Con la luna llena|Melendi
2004|Para que no se duerman mis sentidos|Manolo García
2004|Precisamente ahora|David DeMaría
2004|Ella|Bebe
2004|Nada valgo sin tu amor|Juanes
2004|Everybody's Changing|Keane
2004|Vertigo|U2
2004|¿Por qué no ser amigos?|Hombres G y Dani Martín
2004|Escucha atento|Laura Pausini
2005|Sopa fría|M-Clan
2005|Es mi soledad|Antonio Orozco
2005|She Will Be Loved|Maroon 5
2005|Let Me Show You (The Way)|Natasha Thomas
2005|Missing|Evanescence
2005|Volverte a ver|Juanes
2005|Nunca volverá|El Sueño de Morfeo
2005|El universo sobre mí|Amaral
2005|Stand My Ground|Within Temptation
2005|La camisa negra|Juanes
2005|Caminando por la vida|Melendi
2005|La tortura|Shakira con Alejandro Sanz
2005|Zapatillas|El Canto del Loco
2005|Nada fue un error|Coti con Paulina Rubio y Julieta Venegas
2005|Días de verano|Amaral
2005|Don't Phunk With My Heart|The Black Eyed Peas
2005|Con sólo una sonrisa|Melendi
2005|Have A Nice Day|Bon Jovi
2005|Pokito a poko|Chambao
2005|You're Beautiful|James Blunt
2005|No me crees|Efecto Mariposa con Javier Ojeda
2005|Welcome To My Life|Simple Plan
2005|No|Shakira con Gustavo Cerati
2005|Hung Up|Madonna
2005|Antes que ver el sol|Coti
2006|Volverá|El Canto del Loco
2006|Marta, Sebas, Guille y los demás|Amaral
2006|Rutinas|Chenoa
2006|Sorry|Madonna
2006|Déjame verte|Diego Martín con Raquel del Rosario
2006|Hips Don't Lie|Shakira con Wyclef Jean
2006|Muñeca de trapo|La Oreja de Van Gogh
2006|One|Mary J. Blige con U2
2006|Besos|El Canto del Loco
2006|Me voy|Julieta Venegas
2006|Todo|Pereza
2006|Resurrección|Amaral
2006|Satellites|September
2006|Malabares|Estopa
2006|Nothing Else Matters|Lucie Silvas
2006|Labios compartidos|Maná
2006|Dulce locura|La Oreja de Van Gogh
2006|En qué estrella estará|Nena Daconte
2006|Let Me Out|Dover
2006|Por la boca vive el pez|Fito y Fitipaldis
2006|Te busqué|Nelly Furtado con Juanes
2006|La pared|Shakira
2007|Silencio|David Bisbal
2007|Lucky|Lucky Twice
2007|Te entiendo|Pignoise
2007|Te lo agradezco, pero no|Alejandro Sanz con Shakira
2007|Patience|Take That
2007|Las de la intuición|Shakira
2007|En mi lado del sofá|La Oreja de Van Gogh
2007|Do Ya|Dover
2007|Manda una señal|Maná
2007|Me muero|La Quinta Estación
2007|Unwritten|Natasha Bedingfield
2007|How To Save A Life|The Fray
2007|All Good Things (Come To An End)|Nelly Furtado
2007|Chasing Cars|Snow Patrol
2007|Grace Kelly|MIKA
2007|Calle La Pantomima|Melendi
2007|When The Stars Go Blue|The Corrs con Bono
2007|Umbrella|Rihanna
2007|Monsoon|Tokio Hotel
2007|Nada que perder|Conchita
2007|Me enamora|Juanes
2007|Todo irá bien|Chenoa
2007|Ojalá pudiera borrarte|Maná
2008|No One|Alicia Keys
2008|Sueños rotos|La Quinta Estación
2008|Papeles mojados|Chambao
2008|Estrella polar|Pereza
2008|Don't Stop The Music|Rihanna
2008|Cuando me vaya|Melocos con Natalia Jiménez
2008|Say It Right|Nelly Furtado
2008|Rehab|Amy Winehouse
2008|Como un lobo|Miguel Bosé con Bimba Bosé
2008|¡Eres tonto!|El Canto del Loco
2008|Cuando amanece|Estopa
2008|Apologize|OneRepublic con Timbaland
2008|Kamikaze|Amaral
2008|Gotas de agua dulce|Juanes
2008|Bleeding Love|Leona Lewis
2008|Beautiful Girls|Sean Kingston
2008|Mercy|Duffy
2008|Ella Elle L'a|Kate Ryan
2008|Rise Up|Yves Larock
2008|El último vals|La Oreja de Van Gogh
2008|No dudaría|Rosario Flores
2008|Pretendo hablarte|Beatriz Luengo
2008|Un violinista en tu tejado|Melendi
2008|Tenía tanto que darte|Nena Daconte
2008|Peter Pan|El Canto del Loco
2008|I Kissed A Girl|Katy Perry
2008|Viva la Vida|Coldplay
2008|Quiero ser|Amaia Montero
2009|If I Were A Boy|Beyoncé
2009|Hemicraneal|Estopa
2009|Beggin'|Madcon
2009|Disturbia|Rihanna
2009|Colgando en tus manos|Carlos Baute con Marta Sánchez
2009|Que te quería|La Quinta Estación
2009|This Is The Life|Amy Macdonald
2009|The Boy Does Nothing|Alesha Dixon
2009|Just Dance|Lady Gaga con Colby O'Donis
2009|Human|The Killers
2009|Infinity 2008|Guru Josh Project
2009|Hot N Cold|Katy Perry
2009|Estoy enfermo|Pignoise con Melendi
2009|I'm Yours|Jason Mraz
2009|Poker Face|Lady Gaga
2009|Moving|Macaco
2009|Halo|Beyoncé
2009|Summercat|Billie The Vision & The Dancers
2009|When Love Takes Over|David Guetta con Kelly Rowland
2009|I Gotta Feeling|The Black Eyed Peas
2009|Por quererte|Efecto Mariposa
2009|Manos al aire|Nelly Furtado
2009|Antes de que cuente diez|Fito y Fitipaldis
2009|Looking For Paradise|Alejandro Sanz con Alicia Keys
2009|Ayo Technology|Milow
2009|Esclavo de sus besos|David Bisbal
2010|Happy|Leona Lewis
2010|Russian Roulette|Rihanna
2010|Que nadie|Manuel Carrasco con Malú
2010|Bad Romance|Lady Gaga
2010|Desde cuándo|Alejandro Sanz
2010|Quiero aprender de ti|El Canto del Loco
2010|El run run|Estopa con Rosario Flores
2010|TiK ToK|Kesha
2010|Meet Me Halfway|The Black Eyed Peas
2010|Stereo Love|Edward Maya con Vika Jigulina
2010|Cosas que suenan a...|Maldita Nerea
2010|Sexy Bitch|David Guetta con Akon
2010|Sick of Love|Robert Ramírez
2010|Telephone|Lady Gaga con Beyoncé
2010|Waka Waka (Esto es África)|Shakira con Freshlyground
2010|Wavin' Flag|K'naan con David Bisbal
2010|Alejandro|Lady Gaga
2010|Break Your Heart|Taio Cruz con Ludacris
2010|Club Can't Handle Me|Flo Rida con David Guetta
2010|El secreto de las tortugas|Maldita Nerea
2010|Love the Way You Lie|Eminem con Rihanna
2010|Only Girl (In the World)|Rihanna
2010|Loca|Shakira con El Cata
2010|Cry Cry|Oceana
2011|Barbie de extrarradio|Melendi
2011|The Time (Dirty Bit)|The Black Eyed Peas
2011|Hold My Hand|Michael Jackson con Akon
2011|Who's That Chick?|David Guetta con Rihanna
2011|Tonight (I'm Lovin' You)|Enrique Iglesias con Ludacris
2011|Tu mirada me hace grande|Maldita Nerea
2011|Blanco y negro|Malú
2011|Born This Way|Lady Gaga
2011|On the Floor|Jennifer Lopez con Pitbull
2011|Lead the Way|Carlos Jean con Electric Nana
2011|Mr. Saxobeat|Alexandra Stan
2011|S&M|Rihanna
2011|Give Me Everything|Pitbull con Ne-Yo
2011|Party Rock Anthem|LMFAO
2011|Where Them Girls At|David Guetta con Flo Rida
2011|Till the World Ends|Britney Spears
2011|Bailando por ahí|Juan Magán
2011|Gimme the Base (DJ)|Carlos Jean
2011|Danza Kuduro|Don Omar con Lucenzo
2011|La niña que llora en tus fiestas|La Oreja de Van Gogh
2011|Moves like Jagger|Maroon 5 con Christina Aguilera
2011|Rain Over Me|Pitbull con Marc Anthony
2011|I Wanna Go|Britney Spears
2011|¿No podíamos ser agua?|Maldita Nerea
2011|We Found Love|Rihanna con Calvin Harris
2011|Titanium|David Guetta con Sia
2011|Someone like You|Adele
2012|Ai Se Eu Te Pego|Michel Teló
2012|Got 2 Luv U|Sean Paul con Alexis Jordan
2012|Cometas por el cielo|La Oreja de Van Gogh
2012|Good Feeling|Flo Rida
2012|Stereo Hearts|Gym Class Heroes con Adam Levine
2012|Hangover|Taio Cruz con Flo Rida
2012|International Love|Pitbull con Chris Brown
2012|Yo te esperaré|Cali & El Dandee
2012|Te he echado de menos|Pablo Alborán
2012|Stronger (What Doesn't Kill You)|Kelly Clarkson
2012|Boys Will Be Boys|Paulina Rubio
2012|Somebody That I Used To Know|Gotye con Kimbra
2012|Euphoria|Loreen
2012|No hay 2 sin 3|Cali & El Dandee con David Bisbal
2012|Call Me Maybe|Carly Rae Jepsen
2012|Payphone|Maroon 5 con Wiz Khalifa
2012|Dance Again|Jennifer Lopez con Pitbull
2012|Tacatà|Tacabro
2012|Rayos de sol|José de Rico con Henry Méndez
2012|We Are Young|fun. con Janelle Monáe
2012|Drive By|Train
2012|Whistle|Flo Rida
2012|Pan y mantequilla|Efecto Pasillo
2012|Te voy a esperar|Juan Magán con Belinda
2012|Se vende|Alejandro Sanz
2012|Tanto|Pablo Alborán
2012|Set Fire to the Rain|Adele
2012|Diamonds|Rihanna
2012|This Is Love|will.i.am con Eva Simons
2012|Gangnam Style|PSY
2013|We Are Never Ever Getting Back Together|Taylor Swift
2013|Girl on Fire|Alicia Keys
2013|Mi marciana|Alejandro Sanz
2013|Locked Out of Heaven|Bruno Mars
2013|Don't You Worry Child|Swedish House Mafia con John Martin
2013|Lágrimas desordenadas|Melendi
2013|Scream & Shout|will.i.am con Britney Spears
2013|Try|P!nk
2013|Hall of Fame|The Script con will.i.am
2013|Feel This Moment|Pitbull con Christina Aguilera
2013|No importa que llueva|Efecto Pasillo
2013|Ho Hey|The Lumineers
2013|Tu jardín con enanitos|Melendi
2013|Impossible|James Arthur
2013|Heartbreaker|Auryn
2013|Thrift Shop|Macklemore & Ryan Lewis
2013|Get Lucky|Daft Punk con Pharrell Williams
2013|I Could Be the One|Avicii con Nicky Romero
2013|Let Her Go|Passenger
2013|More than Friends|Inna con Daddy Yankee
2013|Cero|Dani Martín
2013|Blurred Lines|Robin Thicke con T.I. & Pharrell Williams
2013|I Love It|Icona Pop con Charli XCX
2013|Wake Me Up|Avicii
2013|La La La|Naughty Boy con Sam Smith
2013|We Can't Stop|Miley Cyrus
2013|Can't Hold Us|Macklemore & Ryan Lewis
2013|Love Me Again|John Newman
2013|Roar|Katy Perry
2013|Wrecking Ball|Miley Cyrus
2013|Burn|Ellie Goulding
2013|Counting Stars|OneRepublic
2013|Story of My Life|One Direction
2013|Timber|Pitbull con Kesha
2014|A prueba de ti|Malú
2014|The Monster|Eminem con Rihanna
2014|Talk Dirty|Jason Derulo con 2 Chainz
2014|Hey Brother|Avicii
2014|Llegará|Antonio Orozco
2014|Royals|Lorde
2014|Happy|Pharrell Williams
2014|Can't Remember to Forget You|Shakira con Rihanna
2014|Diez mil maneras|David Bisbal
2014|Terriblemente cruel|Leiva
2014|Dark Horse|Katy Perry con Juicy J
2014|Wings|Birdy
2014|Changes|Faul & Wad Ad
2014|Trumpets|Jason Derulo
2014|Bailando|Enrique Iglesias con Descemer Bueno & Gente de Zona
2014|Dare (La La La)|Shakira
2014|We Are One (Ole Ola)|Pitbull con Jennifer Lopez & Claudia Leitte
2014|All of Me|John Legend
2014|Human|Christina Perri
2014|Cola Song|Inna con J Balvin
2014|Stolen Dance|Milky Chance
2014|No amanece|David Bisbal
2014|Summer|Calvin Harris
2014|Am I Wrong|Nico & Vinz
2014|Waves|Mr. Probz
2014|Problem|Ariana Grande con Iggy Azalea
2014|Lovers on the Sun|David Guetta con Sam Martin
2014|Wiggle|Jason Derulo con Snoop Dogg
2014|Rude|MAGIC!
2014|Puppeteer|Auryn
2014|Prayer in C|Lilly Wood & The Prick con Robin Schulz
2014|All About That Bass|Meghan Trainor
2014|Chandelier|Sia
2014|Shake It Off|Taylor Swift
2014|Blame|Calvin Harris con John Newman
2014|Dangerous|David Guetta con Sam Martin
2014|Tocado y hundido|Melendi
2015|Stay with Me|Sam Smith
2015|People Help the People|Birdy
2015|Uptown Funk|Mark Ronson con Bruno Mars
2015|Thinking Out Loud|Ed Sheeran
2015|Animals|Maroon 5
2015|Take Me to Church|Hozier
2015|Love Me Like You Do|Ellie Goulding
2015|Outside|Calvin Harris con Ellie Goulding
2015|Elastic Heart|Sia
2015|The Nights|Avicii
2015|FourFiveSeconds|Rihanna, Kanye West & Paul McCartney
2015|I'm an Albatraoz|AronChupa
2015|Un zombie a la intemperie|Alejandro Sanz
2015|Cheerleader (Felix Jaehn Remix)|OMI
2015|El perdón|Nicky Jam & Enrique Iglesias
2015|See You Again|Wiz Khalifa con Charlie Puth
2015|Lean On|Major Lazer & DJ Snake con MØ
2015|Want to Want Me|Jason Derulo
2015|Él no te da|Dasoul
2015|Are You with Me|Lost Frequencies
2015|Heroes|Måns Zelmerlöw
2015|Five More Hours|Deorro & Chris Brown
2015|I Really Like You|Carly Rae Jepsen
2015|Hey Mama|David Guetta con Nicki Minaj, Bebe Rexha & Afrojack
2015|La Gozadera|Gente de Zona con Marc Anthony
2015|Don't Worry|Madcon con Ray Dalton
2015|I Don't Like It, I Love It|Flo Rida con Robin Thicke
2015|Stole the Show|Kygo con Parson James
2015|Ain't Nobody (Loves Me Better)|Felix Jaehn con Jasmine Thompson
2015|A que no me dejas|Alejandro Sanz
2015|Vuelve|Juan Magán con Paulina Rubio
2015|Marvin Gaye|Charlie Puth con Meghan Trainor
2015|What Do You Mean?|Justin Bieber
2015|Hello|Adele
2015|Locked Away|R. City con Adam Levine
2015|El mismo sol|Álvaro Soler con Jennifer Lopez
2015|Sorry|Justin Bieber
2015|Ginza|J Balvin
2016|Adventure of a Lifetime|Coldplay
2016|Tu enemigo|Pablo López con Juanes
2016|Hundred Miles|Yall con Gabriela Richardson
2016|Stitches|Shawn Mendes
2016|Love Yourself|Justin Bieber
2016|Light It Up|Major Lazer con Nyla & Fuse ODG
2016|Work|Rihanna con Drake
2016|Lush Life|Zara Larsson
2016|Faded|Alan Walker
2016|7 Years|Lukas Graham
2016|Catch & Release (Deepend Remix)|Matt Simons
2016|Stressed Out|Twenty One Pilots
2016|Cheap Thrills|Sia con Sean Paul
2016|Duele el corazón|Enrique Iglesias con Wisin
2016|No|Meghan Trainor
2016|I Took a Pill in Ibiza (Seeb Remix)|Mike Posner
2016|One Dance|Drake con Wizkid & Kyla
2016|Can't Stop the Feeling!|Justin Timberlake
2016|Ain't Your Mama|Jennifer Lopez
2016|Don't Let Me Down|The Chainsmokers con Daya
2016|Cómo te atreves|Morat
2016|This Girl|Kungs vs. Cookin' on 3 Burners
2016|La bicicleta|Carlos Vives con Shakira
2016|Cold Water|Major Lazer con Justin Bieber & MØ
2016|We Don't Talk Anymore|Charlie Puth con Selena Gomez
2016|Closer|The Chainsmokers con Halsey
2016|Ride|Twenty One Pilots
2016|Let Me Love You|DJ Snake con Justin Bieber
2016|Borró Cassette|Maluma
2016|24K Magic|Bruno Mars
2016|Sincericidio|Leiva
2016|Safari|J Balvin con Pharrell Williams, BIA & Sky
2016|The Greatest|Sia con Kendrick Lamar
2016|Heathens|Twenty One Pilots
2016|Lost on You|LP
2016|Starboy|The Weeknd con Daft Punk
2016|Chantaje|Shakira con Maluma
2017|Rockabye|Clean Bandit con Sean Paul & Anne-Marie
2017|Human|Rag'n'Bone Man
2017|Shape of You|Ed Sheeran
2017|Despacito|Luis Fonsi con Daddy Yankee
2017|La lluvia en los zapatos|Leiva
2017|Sexual|Neiked con Dyo
2017|I Feel It Coming|The Weeknd con Daft Punk
2017|Chained to the Rhythm|Katy Perry con Skip Marley
2017|Súbeme la radio|Enrique Iglesias con Descemer Bueno, Zion & Lennox
2017|Something Just Like This|The Chainsmokers con Coldplay
2017|It Ain't Me|Kygo & Selena Gomez
2017|You Don't Know Me|Jax Jones con Raye
2017|Way Down We Go|Kaleo
2017|Me enamoré|Shakira
2017|Hey Ma|Pitbull & J Balvin con Camila Cabello
2017|Felices los 4|Maluma
2017|Swalla|Jason Derulo con Nicki Minaj & Ty Dolla $ign
2017|Sign of the Times|Harry Styles
2017|Issues|Julia Michaels
2017|Malibu|Miley Cyrus
2017|Solo si es contigo|Bombai con Bebe
2017|Attention|Charlie Puth
2017|Yo contigo, tú conmigo (The Gong Gong Song)|Morat & Álvaro Soler
2017|Mi Gente|J Balvin & Willy William con Beyoncé
2017|Wild Thoughts|DJ Khaled con Rihanna & Bryson Tiller
2017|Feels|Calvin Harris con Pharrell Williams, Katy Perry & Big Sean
2017|Me rehúso|Danny Ocean
2017|OK|Robin Schulz con James Blunt
2017|Breaking Bad|Leiva
2017|Galway Girl|Ed Sheeran
2017|No vaya a ser|Pablo Alborán
2017|What About Us|P!nk
2017|Look What You Made Me Do|Taylor Swift
2017|You're the Best Thing About Me|U2
2017|Feel It Still|Portugal. The Man
2017|Havana|Camila Cabello con Young Thug
2017|New Rules|Dua Lipa
2017|Dusk Till Dawn|ZAYN con Sia
2017|Perfect|Ed Sheeran & Beyoncé
2017|Échame la culpa|Luis Fonsi & Demi Lovato
2018|What Lovers Do|Maroon 5 con SZA
2018|Besos en guerra|Morat & Juanes
2018|La llamada|Leiva
2018|Wolves|Selena Gomez & Marshmello
2018|El patio|Pablo López
2018|How Long|Charlie Puth
2018|Corazón|Maluma con Nego do Borel
2018|Déjate llevar|Juan Magán, Belinda, Manuel Turizo, Snova & B-Case
2018|Downtown|Anitta & J Balvin
2018|Lo Malo|Aitana & Ana Guerra
2018|For You|Liam Payne & Rita Ora
2018|X|Nicky Jam & J Balvin
2018|Spinning Over You|REYKO
2018|Never Be the Same|Camila Cabello
2018|These Days|Rudimental con Jess Glynne, Macklemore & Dan Caplen
2018|Friends|Marshmello & Anne-Marie
2018|La cintura|Álvaro Soler
2018|One Kiss|Calvin Harris & Dua Lipa
2018|A partir de hoy|David Bisbal & Sebastián Yatra
2018|1, 2, 3|Sofía Reyes con Jason Derulo & De La Ghetto
2018|Flames|David Guetta & Sia
2018|Leave a Light On|Tom Walker
2018|Solo|Clean Bandit con Demi Lovato
2018|Déjala que baile|Melendi con Alejandro Sanz & Arkano
2018|Fuego|Eleni Foureira
2018|Ni la hora|Ana Guerra & Juan Magán
2018|Girls Like You|Maroon 5 con Cardi B
2018|Teléfono|Aitana
2018|Él no soy yo|Blas Cantó
2018|Qué tienes tú|Dvicio con Jesús Navarro & Mau y Ricky
2018|Cuando nadie ve|Morat
2018|Lo siento|Beret
2018|Promises|Calvin Harris & Sam Smith
2018|Ya no quiero ná|Lola Índigo
2019|Kiss and Make Up|Dua Lipa & BLACKPINK
2019|Shotgun|George Ezra
2019|Perdón|David Bisbal con Greeicy
2019|Vas a quedarte|Aitana
2019|Sweet but Psycho|Ava Max
2019|Love Someone|Lukas Graham
2019|Nothing Breaks Like a Heart|Mark Ronson con Miley Cyrus
2019|Mujer bruja|Lola Índigo & Mala Rodríguez
2019|Say My Name|David Guetta, Bebe Rexha & J Balvin
2019|Bajito|Ana Guerra
2019|High Hopes|Panic! At the Disco
2019|5 sentidos|Dvicio con Taburete
2019|I Don't Care|Ed Sheeran & Justin Bieber
2019|Sucker|Jonas Brothers
2019|Mi persona favorita|Alejandro Sanz & Camila Cabello
2019|Presiento|Morat con Aitana
2019|Calma (Alicia Remix)|Pedro Capó, Alicia Keys & Farruko
2019|Fading|Alle Farben & ILIRA
2019|Don't Call Me Up|Mabel
2019|Con Calma|Daddy Yankee con Snow
2019|Vuela|Bombai
2019|Contando lunares|Don Patricio con Cruz Cafuné
2019|Señorita|Shawn Mendes & Camila Cabello
2019|Someone You Loved|Lewis Capaldi
2019|Yo x Ti, Tu x Mi|ROSALÍA & Ozuna
2019|Qué bonito es querer|Manuel Carrasco
2019|Old Town Road (Remix)|Lil Nas X con Billy Ray Cyrus
2019|Atrévete|Nicky Jam & Sech
2019|Superpoderes|Leiva
2019|So Am I|Ava Max
2019|Dance Monkey|Tones And I
2019|Only Human|Jonas Brothers
2019|Indeciso|Reik, J Balvin & Lalo Ebratt
2019|Me quedo|Aitana y Lola Índigo
2019|Memories|Maroon 5
2020|Si por mí fuera|Beret
2020|Tabú|Pablo Alborán & Ava Max
2020|RITMO (Bad Boys For Life)|The Black Eyed Peas x J Balvin
2020|Don't Start Now|Dua Lipa
2020|La mentira|Dani Martín y Joaquín Sabina
2020|A dónde vamos|Morat
2020|Tusa|KAROL G y Nicki Minaj
2020|+ (más)|Aitana y Cali & El Dandee
2020|Una foto en blanco y negro|David Otero & Taburete
2020|Blinding Lights|The Weeknd
2020|Dosis|Dvicio, Reik y ChocQuibTown
2020|Soldadito de hierro|Nil Moliner con Dani Fernández
2020|Se iluminaba|Fred De Palma con Ana Mena
2020|Before You Go|Lewis Capaldi
2020|Physical|Dua Lipa
2020|Some Say|Nea
2020|Si tú la quieres|David Bisbal y Aitana
2020|Say So|Doja Cat
2020|Rojo|J Balvin
2020|Como si fueras a morir mañana|Leiva
2020|Breaking Me|Topic con A7S
2020|Favorito|Camilo
2020|Sueño|Beret y Pablo Alborán
2020|Savage Love (Laxed - Siren Beat)|Jawsh 685 x Jason Derulo
2020|Kings & Queens|Ava Max
2020|Hawái|Maluma
2020|Jerusalema|Master KG con Nomcebo Zikode
2020|In Your Eyes|The Weeknd
2020|Más de lo que aposté|Aitana y Morat
2020|Break My Heart|Dua Lipa
2020|A un paso de la luna|Ana Mena con Rocco Hunt
2020|Dynamite|BTS
2020|Mi religión|Nil Moliner
2021|Santería|Lola Índigo con Danna Paola y Denise Rosenthal
2021|Tú Me Dejaste De Querer|C. Tangana con La Húngara y Niño de Elche
2021|Diamonds|Sam Smith
2021|Portales|Dani Martín
2021|Vida de Rico|Camilo
2021|Let's Love|David Guetta con Sia
2021|drivers license|Olivia Rodrigo
2021|Juramento eterno de sal|Álvaro de Luna
2021|Hypnotized|Purple Disco Machine y Sophie And The Giants
2021|Chica Ideal|Sebastián Yatra con Guaynaa
2021|My Head & My Heart|Ava Max
2021|11 Razones|Aitana
2021|The Business|Tiësto
2021|Pareja del Año|Sebastián Yatra y Myke Towers
2021|Save Your Tears|The Weeknd
2021|Desde cero|Beret y Melendi
2021|Solo|Omar Montes, Ana Mena y Maffio
2021|Without You|The Kid LAROI
2021|Follow You|Imagine Dragons
2021|Todo De Ti|Rauw Alejandro
2021|Bad Habits|Ed Sheeran
2021|Magia|Álvaro Soler
2021|Kiss Me More|Doja Cat con SZA
2021|Beggin'|Måneskin
2021|Iko Iko (My Bestie)|Justin Wellington con Small Jam
2021|Mon Amour (Remix)|Zzoilo con Aitana
2021|STAY|The Kid LAROI con Justin Bieber
2021|La Niña de la Escuela|Lola Índigo con TINI y Belinda
2021|Un beso de improviso|Ana Mena con Rocco Hunt
2021|Easy On Me|Adele
2021|Loco|Justin Quiles con Chimbala y Zion & Lennox
2021|Shivers|Ed Sheeran
2021|Clima tropical|Dani Fernández
2021|Cold Heart|Elton John con Dua Lipa y PNAU
2021|Libertad|Nil Moliner
2021|Berlín|Aitana
2022|Tacones Rojos|Sebastián Yatra
2022|LA FAMA|ROSALÍA con The Weeknd
2022|My Universe|Coldplay con BTS
2022|Don't Go Yet|Camila Cabello
2022|abcdefu|GAYLE
2022|Heat Waves|Glass Animals
2022|Don't Be Shy|Tiësto con KAROL G
2022|Formentera|Aitana con Nicki Nicole
2022|Música ligera|Ana Mena
2022|Enemy|Imagine Dragons con JID
2022|Where Are You Now|Lost Frequencies con Calum Scott
2022|Bam Bam|Camila Cabello con Ed Sheeran
2022|SloMo|Chanel
2022|As It Was|Harry Styles
2022|PROVENZA|KAROL G
2022|Infinity|Jaymes Young
2022|Te Felicito|Shakira y Rauw Alejandro
2022|MAMIII|Becky G con KAROL G
2022|DESPECHÁ|ROSALÍA
2022|Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap y Quevedo
2022|Dile a los demás|Dani Fernández
2022|Mariposas|Sangiovanni y Aitana
2022|Las 12|Ana Mena con Belinda
2022|Envolver|Anitta
2022|I'm Good (Blue)|David Guetta y Bebe Rexha
2022|La Bachata|Manuel Turizo
2022|Volverá|Dani Martín
2022|Monotonía|Shakira y Ozuna
2022|Quiero decirte|Abraham Mateo y Ana Mena
2022|SNAP|Rosa Linn
2022|Quieres|Aitana con Emilia y Ptazeta
2023|Calm Down|Rema con Selena Gomez
2023|Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap y Shakira
2023|Flowers|Miley Cyrus
2023|Unholy|Sam Smith con Kim Petras
2023|Playa del Inglés|Quevedo con Myke Towers
2023|Nochentera|Vicco
2023|LLYLM|ROSALÍA
2023|TQG|KAROL G y Shakira
2023|BESO|ROSALÍA y Rauw Alejandro
2023|Los Ángeles|Aitana
2023|El Merengue|Manuel Turizo con Marshmello
2023|El Tonto|Lola Índigo con Quevedo
2023|Tattoo|Loreen
2023|Clavaíto|Chanel y Abraham Mateo
2023|Baby Don't Hurt Me|David Guetta con Anne-Marie y Coi Leray
2023|Vagabundo|Sebastián Yatra con Manuel Turizo y Beéle
2023|LALA|Myke Towers
2023|Classy 101|Feid y Young Miko
2023|Todo contigo|Álvaro de Luna
2023|No Se Ve|Emilia, Ludmilla y Zecca
2023|COCO LOCO|Maluma
2023|Ibiza|DePol
2023|Dance The Night|Dua Lipa
2023|vampire|Olivia Rodrigo
2023|Eva Longoria|Ozuna con Davido
2023|Cruel Summer|Taylor Swift
2023|BABY HELLO|Rauw Alejandro y Bizarrap
2023|Madrid City|Ana Mena
2023|Maníaca|Abraham Mateo
2023|COLUMBIA|Quevedo
2023|greedy|Tate McRae
2023|Houdini|Dua Lipa
2023|Bubalu|Feid y Rema
2024|La Original|Emilia y TINI
2024|Así es la vida|Enrique Iglesias y María Becerra
2024|Todo cambia|Dani Fernández
2024|LUNA|Feid y ATL Jacob
2024|Beautiful Things|Benson Boone
2024|1000 cosas|Lola Índigo y Manuel Turizo
2024|Olvidé olvidarte|Marlon y Álvaro de Luna
2024|Lose Control|Teddy Swims
2024|La Falda|Myke Towers
2024|Whatever|Kygo & Ava Max
2024|i like the way you kiss me|Artemas
2024|Stumblin' In|CYRIL
2024|Espresso|Sabrina Carpenter
2024|Si Antes Te Hubiera Conocido|KAROL G
2024|La Reina|Lola Índigo
2024|I Don't Wanna Wait|David Guetta & OneRepublic
2024|Ohnana|Kapo
2024|feelslikeimfallinginlove|Coldplay
2024|Carita triste|Ana Mena y Emilia
2024|A Bar Song (Tipsy)|Shaboozey
2024|Me has invitado a bailar|Dani Fernández
2024|Sinceramente|Annalisa
2024|Soltera|Shakira
2024|Die With A Smile|Lady Gaga con Bruno Mars
2024|Belong Together|Mark Ambor
2024|Degenere|Myke Towers y Benny Blanco
2025|APT.|ROSÉ y Bruno Mars
2025|Gran Vía|Quevedo y Aitana
2025|El último día de nuestras vidas|Dani Martín
2025|Qué pasaría...|Rauw Alejandro y Bad Bunny
2025|Qué Pecao|Manuel Turizo y Kapo
2025|We Pray|Coldplay con Little Simz, Burna Boy, Elyanna y TINI
2025|Mi refe|Beéle con Ovy On The Drums
2025|That's So True|Gracie Abrams
2025|Te confieso|DePol
2025|Cosas Pendientes|Maluma
2025|Capaz (merengueton)|Alleh y Yorghaki
2025|Messy|Lola Young
2025|Ordinary|Alex Warren
2025|Born With a Broken Heart|Damiano David
2025|Azizam|Ed Sheeran
2025|Anxiety|Doechii
2025|Blackout|Emilia, TINI y Nicki Nicole
2025|No tiene sentido|Beéle
2025|6 de febrero|Aitana
2025|Soleao|Myke Towers y Quevedo
2025|Nice To Meet You|Myles Smith
2025|Nexo 04: tu cuerpo en braille|Nil Moliner
2025|Hiekka|Nicky Jam con Beéle
2025|Tú vas sin (fav)|Rels B
2025|Golden|HUNTR/X
2025|Sapphire|Ed Sheeran
2025|Superestrella|Aitana
2025|Dios Es Un Stalker|ROSALÍA
2025|La Perla|ROSALÍA y Yahritza y Su Esencia
2025|The Fate of Ophelia|Taylor Swift
2025|¿Y si lo hacemos?|Dani Fernández y Valeria Castro
2026|Daddy Yankee: Bzrp Music Sessions, Vol. 0/66|Bizarrap y Daddy Yankee
2026|Back to Friends|sombr
2026|End of Beginning|Djo
2026|I Just Might|Bruno Mars
2026|Dardos|Romeo Santos y Prince Royce
2026|La Villa|Ryan Castro y Kapo
2026|Opalite|Taylor Swift
2026|Por un pendejo no se llora (Salud mi reina)|Manuel Turizo
2026|Ayer la vi (BPA26)|Juan Magán y Omar Montes
2026|Drop Dead|Olivia Rodrigo
2026|La Graciosa|Quevedo y Elvis Crespo
2026|Dracula (Remix)|Tame Impala con JENNIE
2026|Dai Dai|Shakira con Burna Boy
2026|El bachatón de la L|Lola Índigo y Lucho RK
2026|Bring Your Love|Madonna y Sabrina Carpenter
2026|Pa ti toa|Ana Mena y Lola Índigo
2026|Jamaican (Bam Bam)|HUGEL y Solto
2026|Mr. Know It All|Teddy Swims
2026|Dime dónde estás|Álvaro de Luna
2026|Hate That I Made You Love Me|Ariana Grande
2026|BbY WOW|KAROL G, Judeline y Rusowsky
2026|Love Me Not|Ravyn Lenae
2026|So Easy (To Fall In Love)|Olivia Dean
2026|Retrica|Lucho RK
2026|Conexión psíquica|Aitana
`;

// Artistas españoles (se compara con el artista principal, antes de "con", "y", "&", ",").
const SPANISH_ARTISTS = `
Los Brincos|Los Bravos|Los Pekenikes|Bruno Lomas|Raphael|Juan|Pic-Nic|Massiel|Los Canarios|Karina|Salomé|
Georgie Dann|Fórmula V|Los Payos|Juan Pardo|Víctor Manuel|Julio Iglesias|Los Diablos|Andrés do Barro|María Ostiz|
Nino Bravo|Peret|Mari Trini|Trébol|Tony Ronald|Micky|Miguel Ríos|Arena caliente|Marisol|Camilo Sesto|Santabárbara|
Juan Bau|Patxi Andión|Mocedades|Manolo Otero|Barrabás|Miguel Gallardo|José Luis Perales|Desmadre 75|Nubes grises|
Lolita|Daniel Velázquez|Joan Baptista Humet|Juan Camacho|Junior|Danny Daniel|Tony Landa|Los Puntos|Sergio|Cecilia|
Lorenzo Santamaría|Pablo Abraira|Los Ángeles|Jarcha|Ana|Luis Fierro|Elsa Baeza|Gonzalo|Tequila|Rocío Dúrcal|Laredo|
Pecos|Triana|Miguel Bosé|Ana Belén|Iván|Red de San Luis|Pedro Marín|Rocío Jurado|Dyango|Paloma San Basilio|Coz|
Orquesta Mondragón|Bertín Osborne|María Jesús|Tino Casal|Joan Manuel Serrat|Antonio Flores|Obús|Francisco|
María Jiménez|Barón Rojo|Carmín|Mecano|Lucía|Alaska|Azul|Luis Cobos|Leño|Luz Casal|La Trinca|Emilio José|Video|
Chiquetete|Danza Invisible|Platino|Olé Olé|RH+|Pistones|Los Elegantes|La Unión|Bravo|Trupita|Luis Eduardo Aute|
Pato de Goma|Objetivo Birmania|Diseño|Cadillac|Ana Curra|La Década Prodigiosa|Nacha Pop|Ramoncín|La Mode|Rosendo|
Hombres G|Los Nikis|Radio Futura|Gabinete Caligari|Agustín Pantoja|Duncan Dhu|Los Secretos|Cuentos Chinos|Cómplices|
Mango|El Último de la Fila|Álex|Los Rebeldes|El Norte|Los Ronaldos|Rey Lui|La Guardia|Héroes del Silencio|
The Refrescos|Loquillo|Locomía|Objetivo Birmania|Dinamita pa los Pollos|La Frontera|Modestia Aparte|Wilfred|
Tam Tam Go!|La Trampa|Emilio Aragón|Celtas Cortos|Sergio Dalma|Tennessee|Seguridad Social|
No Me Pises Que Llevo Chanclas|Alejandro Sanz|El Golpe|Presuntos Implicados|Los Limones|Los Sencillos|
Terapia Nacional|OBK|Cabaret Pop|Platón|Mikel Erentxun|Valera|Antonio Vega|Rosario Flores|Los Rodríguez|Viceversa|
Manolo Tena|Amistades Peligrosas|David Santisteban|Revólver|Siete 7 Black|Joaquín Sabina|Juan Perro|Ketama|Elbosco|
Rosana|Ella Baila Sola|Rebeca|Lydia|Nacho Cano|Javier Álvarez|David Summers|Marta Sánchez|Navajita Plateá|
Ana Torroja|Jarabe de Palo|Inma Serrano|Dover|Bunbury|Mónica Naranjo|Manolo García|DJ Kun|Undrop|
La Oreja de Van Gogh|La Rabia del Milenio|Hevia|Los Cucas|Café Quijano|Moneda Dura|Enrique Iglesias|M-Clan|
Melón Diesel|Miranda Warning|Raúl|José el Francés|Carlos Núñez|Estopa|El Canto del Loco|Sonia|David Civera|
Hijas del Sol|Malú|Fangoria|La Cabra Mecánica|Álex Ubago|Amaral|Antonio Orozco|Chenoa|Alejandro Parreño|
David Bisbal|Las Ketchup|David Bustamante|Naím Thomas|Rosa|UPA Dance|Beth|David DeMaría|Andy|Las Niñas|Fran Perea|
Junior Míguez|Vega|Mägo de Oz|Iguana Tango|Merche|Bebe|Melendi|El Sueño de Morfeo|Chambao|Efecto Mariposa|
Diego Martín|Pereza|Nena Daconte|Fito y Fitipaldis|Pignoise|La Quinta Estación|Conchita|Melocos|Beatriz Luengo|
Amaia Montero|Macaco|Manuel Carrasco|Maldita Nerea|Robert Ramírez|Carlos Jean|Juan Magán|Pablo Alborán|
José de Rico|Efecto Pasillo|Auryn|Dani Martín|Leiva|Dasoul|Álvaro Soler|Pablo López|Bombai|Blas Cantó|Ana Guerra|
Beret|Lola Índigo|Aitana|Dvicio|Don Patricio|ROSALÍA|REYKO|Nil Moliner|David Otero|Ana Mena|C. Tangana|
Álvaro de Luna|Omar Montes|Zzoilo|Dani Fernández|Chanel|Bizarrap y Quevedo|Abraham Mateo|Quevedo|Vicco|Marlon|
Rels B|Lucho RK
`;

const SONGS = (() => {
  const key = (s) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const spanish = new Set(SPANISH_ARTISTS.split("|").map(key).filter(Boolean));
  const lead = (artist) => artist.split(/\s+(?:con|y|&|x|vs\.)\s+|,\s*/i)[0];
  const seen = new Set();
  const songs = [];

  for (const line of LOS40_RAW.split("\n")) {
    const [year, title, artist] = line.split("|").map((s) => s && s.trim());
    if (!year || !title || !artist) continue;
    const id = key(`${title}|${artist}`);
    if (seen.has(id)) continue; // si repite número 1, se queda el primer año
    seen.add(id);
    const origin = spanish.has(key(artist)) || spanish.has(key(lead(artist))) ? "es" : "int";
    songs.push([title, artist, Number(year), origin]);
  }
  return songs;
})();
