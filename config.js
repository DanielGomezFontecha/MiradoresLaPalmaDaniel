var config = {
    style: 'mapbox://styles/danielgomezfontecha/cmhtcxsqw000q01sa9mukass9',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoiZGFuaWVsZ29tZXpmb250ZWNoYSIsImEiOiJjbWhod25kdHIwYmRwMmpxd3M1bWl5ZnNpIn0.rnCu3f8n10M_-c7krfeUWg',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Miradores de la isla de La Palma',
    subtitle: 'Lugares desde donde observar el mundo desde arriba',
    byline: 'Daniel Gómez-Fontecha Gómez',
    footer: 'Source: source citations, etc. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Mirador Llano del Jable',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/La_Palma_-_El_Paso_-_LP-301_-_Llano_del_Jable_%28Mirador_Llano_del_Jable%29_03_ies.jpg/640px-La_Palma_-_El_Paso_-_LP-301_-_Llano_del_Jable_%28Mirador_Llano_del_Jable%29_03_ies.jpg',
            description: 'Situado en el municipio de El Paso y a 1.200 metros sobre el nivel del mar, el Mirador Llano del Jable permite a cada visitante disfrutar de una vista al valle de Aridane, donde se encuentra el antiguo volcán de La Quemada. Un paisaje tan volcánico como espléndido que deslumbrará a cualquiera que lo admire.',
            location: {
                center: [-17.848560312720142, 28.61740511578194],
                zoom: 12.50,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Mirador Llano de Las Ventas',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/La_Palma_-_Brena_Baja_-_LP-301_-_Mirador_Llano_de_Las_Ventas_06_ies.jpg/640px-La_Palma_-_Brena_Baja_-_LP-301_-_Mirador_Llano_de_Las_Ventas_06_ies.jpg',
            description: 'Ubicado en el Municipio de la Breña Beja y a 1.320 metros de altitud, este mirador ofrece una vista tan única como bella de la costa este de la isla. Además, los más aficionados a la astronomía disponen también de un pequeño indicador, que señala a la Estrella Polar, y que supone toda una invitación para admirar y/o observar, con un telescopio, uno de los cielos "más limpios del planeta".',
            location: {
                center: [-17.8231809996034, 28.6136020003892, 0],
                zoom: 15.08,
                pitch: 70.28,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Mirador de La Muralla',
            image: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Tijarafe%2C_La_Palma%2C_barranco.jpg',
            description: 'Ideal para aquellos que desean admirar los astros que cada noche iluminan el firmamento de la isla. Situado en el barrio de Aguatavar, en el municipio de Tijarafe, este mirador es el lugar perfecto para disfrutar de un espectacular atardecer. Un lugar único al que acudir con amigos, familia o pareja para disfrutar de la tarde y pasear por esta localidad ubicada en el noroeste de la isla.',
            location: {
                center: [-17.96289550231255, 28.7281738097595],
                zoom: 19.08,
                pitch: 30.01,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Mirador del Aeropuerto',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/La_Palma_Mirador_del_Aeropuerto_R01.jpg/640px-La_Palma_Mirador_del_Aeropuerto_R01.jpg',
            description: 'Desde este mirador, que acoge a cada visitante con los brazos abiertos, se puede observar una vista única de la costa y de la pista del aeropuerto insular. ¡Todo un despegue hacia el cielo!.',
            location: {
                center: [-17.7581408864111, 28.638526930743666],
                zoom: 18.14,
                pitch: 70.28,
                bearing: -88.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fifth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Mirador de Las Mimbreras',
            image: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/La_Palma_-_Barlovento_-_LP-109_-_Mirador_de_Las_Mimbreras_02_ies.jpg',
            description: 'Desde Barlovento, una localidad ubicada en el noroeste de la isla, este mirador rodeado de naturaleza ofrece una preciosa vista de las montañas y de la costa norte de la isla ideal para finalizar una jornada de senderismo.',
            location: {
                center: [-17.8208889996023, 28.8114380000189, 0],
                zoom: 18.14,
                pitch: 70.28,
                bearing: -67.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sixth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Mirador de El Charco',
            image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/La_Palma_-_Fuencaliente_-_LP-2_-_Mirador_de_Aldea_del_Charco_01_ies.jpg',
            description: 'En el municipio de Fuencaliente, el Mirador del Charco permite admirar una preciosa vista del Paisaje Protegido de Tamanca. Este paraje, ubicado en el suroeste de la isla y que engloba también a las localidades de El Paso y los Llanos de Aridane, ocupa una larga franja en la ladera occidental de Cumbre Vieja.',
            location: {
                center: [-17.8659420000962, 28.5349519996947, 0],
                zoom: 15.14,
                pitch: 68.28,
                bearing: -70.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'seven-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Mirador de Las Angustias',
            image: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/I08_914_Barranco_de_las_Angustias%2C_Tazacorte.jpg',
            description: 'En el municipio de Fuencaliente, el Mirador del Charco permite admirar una preciosa vista del Paisaje Protegido de Tamanca. Este paraje, ubicado en el suroeste de la isla y que engloba también a las localidades de El Paso y los Llanos de Aridane, ocupa una larga franja en la ladera occidental de Cumbre Vieja.',
            location: {
                center: [-17.9331210002653, 28.6616310003216, 0],
                zoom: 18.14,
                pitch: 56.28,
                bearing: -70.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'eight-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Mirador Barranco de Los Gomeros',
            image: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/La_Palma_-_Santa_Cruz_-_LP-1_-_Mirador_Barranco_de_Los_Gomeros_03_ies.jpg',
            description: 'Una estatua de bronce de una mujer mirando el horizonte preside este mirador en homenaje a aquellos gomeros que emigraron a la isla en los años cincuenta y sesenta.',
            location: {
                center: [-17.75511881226795, 28.703504174903994],
                zoom: 16.14,
                pitch: 40.28,
                bearing: 80.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'nine-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Mirador de La Concepción',
            image: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/La_Palma_-_Mirador_de_la_Concepci%C3%B3n.jpg',
            description: 'Desde este mirador, tanto locales como turistas podrán admirar las mejores vistas de la ciudad de Santa Cruz de La Palma, con el puerto y con el aeropuerto de la isla en el lado opuesto.',
            location: {
                center: [-17.77831817241836, 28.673571821659493],
                zoom: 15.14,
                pitch: 53.28,
                bearing: 50.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'ten-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Mirador de Los Brecitos',
            image: 'https://upload.wikimedia.org/wikipedia/commons/5/50/View_on_the_Caldera_de_Taburiente_02.jpg',
            description: 'Además de poder mirar desde lo alto el Parque Nacional de la Caldera de Taburiente, este mirador también marca el inicio de un sendero con destino barranco de las Angustias.',
            location: {
                center: [-17.90061770382454, 28.711563510683607],
                zoom: 14.14,
                pitch: 53.28,
                bearing: 30.80
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }


    ]
}
