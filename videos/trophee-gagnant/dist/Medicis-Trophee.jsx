// MEDICIS IMMOBILIER NEUF - Trophee du gagnant
// Construit un projet After Effects natif (calques texte, formes et masques modifiables).
// Utilisation : Fichier > Scripts > Executer le fichier de script...
// Compatible After Effects 2020 et plus, en francais comme en anglais.
(function () {
    var LOGO = [{n:"Trac\u00e9 1",o:0,c:[[[[49.37,137.61],[52.01,137.61],[52.01,160.67],[49.37,160.67]],[[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 2",o:0,c:[[[[62.41,137.61],[66.29,137.61],[73.61,151.15],[74.25,151.15],[81.57,137.61],[85.58,137.61],[85.58,160.67],[82.97,160.67],[82.97,142.62],[82.34,142.62],[75.45,155.96],[72.54,155.96],[65.69,142.62],[65.05,142.62],[65.05,160.67],[62.41,160.67]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 3",o:0,c:[[[[96.06,137.61],[99.94,137.61],[107.26,151.15],[107.9,151.15],[115.22,137.61],[119.23,137.61],[119.23,160.67],[116.62,160.67],[116.62,142.62],[115.99,142.62],[109.1,155.96],[106.19,155.96],[99.34,142.62],[98.7,142.62],[98.7,160.67],[96.06,160.67]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 4",o:0,c:[[[[128.43,149.14],[140.5,137.21],[152.57,149.14],[140.5,161.07]],[[0,6.78],[-6.86,0],[0,-6.78],[6.89,0]],[[0,-6.79],[6.86,0],[0,6.78],[-6.89,0]]],[[[149.85,149.14],[140.49,140.42],[131.13,149.14],[140.49,157.86]],[[0,4.98],[5.32,0],[0,-4.98],[-5.32,0]],[[0,-4.98],[-5.32,0],[0,4.98],[5.31,0]]]]},{n:"Trac\u00e9 5",o:0,c:[[[[180.35,154.46],[173.83,160.68],[161.76,160.68],[161.76,137.62],[173.42,137.62],[179.44,143.4],[176.2,148.51]],[[0,-2.74],[3.71,0],[0,0],[0,0],[0,0],[0,-3.34],[1.97,-0.9]],[[0,3.58],[0,0],[0,0],[0,0],[3.41,0],[0,2.27],[2.51,0.87]]],[[[164.41,140.75],[164.41,147.33],[172.9,147.33],[176.78,143.99],[172.9,140.75]],[[0,0],[0,0],[0,0],[0,1.97],[2.28,0]],[[0,0],[0,0],[2.17,0],[0,-1.91],[0,0]]],[[[177.64,153.86],[173.33,150.12],[164.41,150.12],[164.41,157.54],[173.33,157.54]],[[0,2.18],[2.51,0],[0,0],[0,0],[0,0]],[[0,-2.21],[0,0],[0,0],[0,0],[2.51,0]]]]},{n:"Trac\u00e9 6",o:0,c:[[[[189.5,137.61],[192.14,137.61],[192.14,160.67],[189.5,160.67]],[[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 7",o:0,c:[[[[217.14,157.53],[217.14,160.67],[202.53,160.67],[202.53,137.61],[205.17,137.61],[205.17,157.53]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 8",o:0,c:[[[[225.3,137.61],[227.94,137.61],[227.94,160.67],[225.3,160.67]],[[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 9",o:0,c:[[[[254.62,157.53],[254.62,160.67],[238.34,160.67],[238.34,137.61],[254.45,137.61],[254.45,140.75],[240.98,140.75],[240.98,147.53],[253.35,147.53],[253.35,150.61],[240.98,150.61],[240.98,157.53]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 10",o:0,c:[[[[272.62,152.49],[266.3,152.49],[266.3,160.68],[263.66,160.68],[263.66,137.62],[274.02,137.62],[281.57,145.04],[275.72,152.33],[281.8,160.69],[278.59,160.69]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,-4.21],[3.44,-0.74],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[4.31,0],[0,3.68],[0,0],[0,0],[0,0]]],[[[266.3,149.34],[273.95,149.34],[278.86,145.03],[273.95,140.75],[266.3,140.75]],[[0,0],[0,0],[0,2.54],[2.9,0],[0,0]],[[0,0],[2.91,0],[0,-2.51],[0,0],[0,0]]]]},{n:"Trac\u00e9 11",o:0,c:[[[[304.27,137.61],[307.38,137.61],[320.45,155.53],[320.92,155.53],[320.92,137.61],[323.53,137.61],[323.53,160.67],[320.45,160.67],[307.38,142.75],[306.91,142.75],[306.91,160.67],[304.27,160.67]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 12",o:0,c:[[[[350.28,157.53],[350.28,160.67],[334,160.67],[334,137.61],[350.11,137.61],[350.11,140.75],[336.64,140.75],[336.64,147.53],[349.01,147.53],[349.01,150.61],[336.64,150.61],[336.64,157.53]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 13",o:0,c:[[[[358.66,151.85],[358.66,137.61],[361.27,137.61],[361.27,151.78],[368.02,157.86],[374.81,151.78],[374.81,137.61],[377.42,137.61],[377.42,151.85],[368.03,161.07]],[[0,5.24],[0,0],[0,0],[0,0],[-3.84,0],[0,3.47],[0,0],[0,0],[0,0],[5.35,0]],[[0,0],[0,0],[0,0],[0,3.48],[3.88,0],[0,0],[0,0],[0,0],[0,5.25],[-5.31,0]]]]},{n:"Trac\u00e9 14",o:0,c:[[[[390.19,140.75],[390.19,147.7],[401.45,147.7],[401.45,150.84],[390.19,150.84],[390.19,160.67],[387.55,160.67],[387.55,137.61],[402.83,137.61],[402.83,140.75]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 15",o:0,c:[[[[272.73,18.295],[282.305,9.25],[291.88,18.295],[282.305,27.34]],[[0,4.996],[-5.288,0],[0,-4.996],[5.288,0]],[[0,-4.996],[5.288,0],[0,4.996],[-5.288,0]]]]},{n:"Trac\u00e9 16",o:0,c:[[[[370.63,18.295],[380.205,9.25],[389.78,18.295],[380.205,27.34]],[[0,4.996],[-5.288,0],[0,-4.996],[5.288,0]],[[0,-4.996],[5.288,0],[0,4.996],[-5.288,0]]]]},{n:"Trac\u00e9 17",o:0,c:[[[[5.97,39.22],[19.79,39.22],[21.59,49.44],[42.45,37.56],[62.35,49.44],[84.04,37.56],[108.91,65.33],[108.91,108.3],[92.74,108.3],[92.74,67.13],[81,52.07],[65.53,75.01],[65.53,108.31],[49.36,108.31],[49.36,67.14],[37.62,52.08],[22.15,75.71],[22.15,108.32],[5.98,108.32]],[[0,0],[0,0],[0,0],[-9.53,0],[-4.29,-8.56],[-8.84,0],[0,-18.24],[0,0],[0,0],[0,0],[7.04,0],[0,-15.48],[0,0],[0,0],[0,0],[7.04,0],[0,-16.17],[0,0],[0,0]],[[0,0],[0,0],[3.59,-6.49],[8.43,0],[4.97,-7.74],[14.78,0],[0,0],[0,0],[0,0],[0,-10.22],[-8.43,0],[0,0],[0,0],[0,0],[0,-10.22],[-8.29,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 18",o:0,c:[[[[151.72,109.96],[117.04,73.9],[151.58,37.56],[185.57,71.82],[185.02,78.04],[132.93,78.04],[152.69,95.72],[169.82,85.36],[183.22,91.58]],[[15.75,0],[0,20.86],[-20.59,0],[0,-18.37],[0.41,-1.8],[0,0],[-10.23,0],[-3.18,6.08],[0,0]],[[-21.28,0],[0,-21.28],[22.38,0],[0,1.93],[0,0],[1.66,12.43],[8.7,0],[0,0],[-5.11,10.92]]],[[[133.21,66.58],[169.27,66.58],[151.59,50.97]],[[2.08,-11.05],[0,0],[9.25,0]],[[0,0],[-1.24,-10.09],[-8.57,0]]]]},{n:"Trac\u00e9 19",o:0,c:[[[[223.22,109.96],[189.92,73.76],[223.77,37.56],[245.32,47.78],[245.32,9.52],[261.49,9.52],[261.49,108.31],[247.67,108.31],[245.87,98.91]],[[10.36,0],[0,21.42],[-18.24,0],[-3.45,-5.11],[0,0],[0,0],[0,0],[0,0],[0,0]],[[-18.65,0],[0,-21.42],[10.5,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-3.73,5.8]]],[[[206.23,73.76],[226.4,95.59],[246.3,73.76],[226.4,51.93]],[[0,-12.71],[-11.6,0],[0,12.99],[11.47,0]],[[0,12.71],[11.47,0],[0,-12.99],[-11.47,0]]]]},{n:"Trac\u00e9 20",o:0,c:[[[[274.29,39.22],[290.46,39.22],[290.46,108.3],[274.29,108.3]],[[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 21",o:0,c:[[[[298.75,73.76],[334.26,37.56],[365.21,57.04],[350.7,63.12],[333.84,51.93],[315.19,73.76],[334.26,95.59],[350.84,84.54],[365.49,90.76],[333.99,109.96]],[[0,20.73],[-20.59,0],[-5.25,-12.16],[0,0],[8.57,0],[0,-12.85],[-11.33,0],[-2.9,6.49],[0,0],[15.61,0]],[[0,-20.72],[14.78,0],[0,0],[-3.18,-6.91],[-11.05,0],[0,12.71],[8.43,0],[0,0],[-4.84,11.05],[-20.59,0]]]]},{n:"Trac\u00e9 22",o:0,c:[[[[372.19,39.22],[388.36,39.22],[388.36,108.3],[372.19,108.3]],[[0,0],[0,0],[0,0],[0,0]],[[0,0],[0,0],[0,0],[0,0]]]]},{n:"Trac\u00e9 23",o:0,c:[[[[394.27,91.73],[406.7,86.07],[420.93,96.71],[431.43,88.56],[421.48,78.61],[412.78,75.29],[398.96,56.09],[420.65,37.58],[441.93,50.29],[429.91,57.34],[420.79,50.29],[413.88,56.37],[420.51,63.55],[429.91,67.14],[446.35,88.56],[420.65,109.98]],[[3.87,10.78],[0,0],[-6.63,0],[0,4.42],[7.46,2.77],[0,0],[0,8.84],[-12.57,0],[-4.01,-8.01],[0,0],[4.01,0],[0,-3.59],[-4.56,-1.79],[0,0],[0,-10.92],[15.48,0]],[[0,0],[2.76,6.91],[6.91,0],[0,-4.14],[0,0],[-9.12,-3.45],[0,-10.64],[10.36,0],[0,0],[-1.93,-4.56],[-4.01,0],[0,3.32],[0,0],[10.36,3.87],[0,12.16],[-13.82,0]]]]},{n:"Trac\u00e9 24",o:1,c:[[[[175.98,16.37],[169.1,4.52],[125.56,17.85],[125.56,31.61]],[[-22.53,13.08],[0,0],[4.8,-0.49],[0,0]],[[0,0],[-17.49,10.16],[0,0],[1.16,-0.08]]]]}];

    var FPS = 30, DUR = 8;
    // Tout est pose a STILL : la derniere seconde reste fixe (raccord montage).
    var STILL = 7;

    var C = {
        noir: [0.012, 0.020, 0.040],
        bleu: [0.216, 0.380, 0.678],   // #3761ad
        jaune: [0.886, 0.871, 0.243],  // #e2de3e
        orange: [0.918, 0.396, 0.239], // #ea653d
        ciel: [0.690, 0.773, 0.918],
        blanc: [1, 1, 1]
    };

    // Mise en page des deux formats.
    // bandes : x, y = pointe arrondie ; sens 1 = la bande remonte vers le haut gauche,
    // -1 = elle descend vers le bas droit ; ep = epaisseur ; op = opacite ; t = entree.
    var FORMATS = {
        "4x5": {
            w: 1080, h: 1350,
            photo: { x: 540, y: 640, c: 654 },
            logo: { x: 92, y: 88, l: 250 },
            perf: { x: 988, y: 178, corps: 124, leg: 32, max: 440, dy: 54 },
            titre: { y: 1056, max: 960, ech: 108 },
            nom: { y: 1183, corps: 60, max: 900 },
            agence: { y: 1247, corps: 34, max: 900 },
            bandes: [
                { x: 466, y: 250, sens: 1, ep: 112, op: 42, t: 0.00 },
                { x: 846, y: 372, sens: 1, ep: 112, op: 53, t: 0.12 },
                { x: 792, y: 60, sens: 1, ep: 112, op: 31, t: 0.24 },
                { x: 372, y: 640, sens: 1, ep: 112, op: 34, t: 0.10 },
                { x: 282, y: 1236, sens: 1, ep: 112, op: 45, t: 0.20 },
                { x: 330, y: 930, sens: -1, ep: 112, op: 50, t: 0.16 },
                { x: 690, y: 950, sens: -1, ep: 112, op: 35, t: 0.28 },
                { x: 996, y: 1010, sens: -1, ep: 112, op: 26, t: 0.36 }
            ]
        },
        "16x9": {
            w: 1920, h: 1080,
            photo: { x: 960, y: 440, c: 640 },
            logo: { x: 110, y: 92, l: 290 },
            perf: { x: 1810, y: 186, corps: 132, leg: 34, max: 460, dy: 56 },
            titre: { y: 838, max: 1300, ech: 108 },
            nom: { y: 972, corps: 58, max: 1300 },
            agence: { y: 1030, corps: 33, max: 1300 },
            bandes: [
                { x: 560, y: 330, sens: 1, ep: 120, op: 37, t: 0.00 },
                { x: 1010, y: 440, sens: 1, ep: 120, op: 53, t: 0.10 },
                { x: 1130, y: 96, sens: 1, ep: 120, op: 31, t: 0.22 },
                { x: 520, y: 760, sens: 1, ep: 120, op: 45, t: 0.14 },
                { x: 300, y: 1010, sens: 1, ep: 120, op: 26, t: 0.24 },
                { x: 1180, y: 420, sens: -1, ep: 120, op: 50, t: 0.16 },
                { x: 1000, y: 700, sens: -1, ep: 120, op: 33, t: 0.28 },
                { x: 1560, y: 330, sens: -1, ep: 120, op: 23, t: 0.36 }
            ]
        }
    };

    // Bandeau a incruster sur une scene (image ou video), facon habillage TV.
    // x1..x4 = bords verticaux : photo | plaque translucide | bloc performance.
    var BANDEAU = {
        w: 1920, h: 1080,
        x1: 70, x2: 358, x3: 870, x4: 1096, y1: 724, y2: 1012, r: 34,
        logo: { x: 84, y: 66, l: 262 },
        nuit: [0.020, 0.062, 0.145],
        titre: { y: 821, corps: 25 }, nom: { y: 889, corps: 60 }, agence: { y: 939, corps: 29 },
        chiffre: { y: 875, corps: 108 }, legende: { y: 925, corps: 26, pas: 33 }
    };

    // ------------------------------------------------------------------ saisie
    function saisir() {
        var w = new Window("dialog", "M\u00e9dicis \u2013 Troph\u00e9e du gagnant");
        w.orientation = "column";
        w.alignChildren = ["fill", "top"];
        function champ(libelle, defaut) {
            var g = w.add("group");
            var s = g.add("statictext", undefined, libelle);
            s.preferredSize.width = 150;
            var e = g.add("edittext", undefined, defaut);
            e.preferredSize.width = 300;
            return e;
        }
        var titre = champ("Titre", "F\u00e9licitations");
        var gt = w.add("group");
        gt.alignment = "right";
        function raccourci(mot) {
            var b = gt.add("button", undefined, mot);
            b.onClick = function () { titre.text = mot; };
        }
        raccourci("F\u00e9licitations");
        raccourci("Gagnant");
        raccourci("Gagnante");
        var nom = champ("Pr\u00e9nom Nom", "Camille Durand");
        var agence = champ("Agence (ville)", "Agence de Lyon");
        var chiffre = champ("Performance : chiffre", "22");
        var legende = champ("Performance : l\u00e9gende", "contacts pour une VB");
        var gp = w.add("group");
        var lp = gp.add("statictext", undefined, "Photo");
        lp.preferredSize.width = 150;
        var bp = gp.add("button", undefined, "Choisir...");
        var np = gp.add("statictext", undefined, "aucune (silhouette provisoire)");
        np.preferredSize.width = 210;
        var photo = null;
        bp.onClick = function () {
            var f = File.openDialog("Photo du gagnant");
            if (f) { photo = f; np.text = decodeURI(f.name); }
        };
        var gf = w.add("group");
        var a = gf.add("checkbox", undefined, "Portrait 1080 x 1350");
        var b = gf.add("checkbox", undefined, "Paysage 1920 x 1080");
        var c = gf.add("checkbox", undefined, "Bandeau \u00e0 incruster");
        var gs = w.add("group");
        var ls = gs.add("statictext", undefined, "Sc\u00e8ne du bandeau");
        ls.preferredSize.width = 150;
        var bs = gs.add("button", undefined, "Choisir...");
        var ns = gs.add("statictext", undefined, "aucune (fond transparent)");
        ns.preferredSize.width = 210;
        var scene = null;
        bs.onClick = function () {
            var f = File.openDialog("Image ou vid\u00e9o de fond");
            if (f) { scene = f; ns.text = decodeURI(f.name); c.value = true; }
        };
        a.value = true;
        b.value = true;
        var ga = w.add("group");
        ga.alignment = "right";
        ga.add("button", undefined, "Annuler", { name: "cancel" });
        ga.add("button", undefined, "Cr\u00e9er l'animation", { name: "ok" });
        if (w.show() !== 1) { return null; }
        var formats = [];
        if (a.value) { formats.push("4x5"); }
        if (b.value) { formats.push("16x9"); }
        if (c.value) { formats.push("bandeau"); }
        return {
            scene: scene, titre: titre.text, nom: nom.text, agence: agence.text,
            chiffre: chiffre.text, legende: legende.text, photo: photo, formats: formats
        };
    }

    // ------------------------------------------------------------------ outils
    function tr(calque, nom) {
        return calque.property("ADBE Transform Group").property("ADBE " + nom);
    }

    // Cles avec lissage : sortie so %, arrivee ar % (vitesse nulle aux deux bouts).
    function cles(prop, liste, so, ar) {
        var i, d, n = 1, k, e1, e2;
        for (i = 0; i < liste.length; i++) { prop.setValueAtTime(liste[i][0], liste[i][1]); }
        if (prop.propertyValueType === PropertyValueType.TwoD) { n = 2; }
        if (prop.propertyValueType === PropertyValueType.ThreeD) { n = 3; }
        for (k = 1; k <= prop.numKeys; k++) {
            e1 = [];
            e2 = [];
            for (d = 0; d < n; d++) {
                e1.push(new KeyframeEase(0, ar || 88));
                e2.push(new KeyframeEase(0, so || 12));
            }
            prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            prop.setTemporalEaseAtKey(k, e1, e2);
        }
    }

    function effet(calque, matchName, nom) {
        var e = calque.property("ADBE Effect Parade").addProperty(matchName);
        if (nom) { e.name = nom; }
        return e;
    }

    function reglerEffet(calque, matchName, valeurs) {
        var e = effet(calque, matchName), i;
        for (i = 0; i < valeurs.length; i++) {
            e.property(matchName + "-000" + valeurs[i][0]).setValue(valeurs[i][1]);
        }
        return e;
    }

    // forme : 1 = lineaire, 2 = radial ; dispersion = evite les paliers dans les noirs
    function degrade(calque, p1, c1, p2, c2, forme) {
        return reglerEffet(calque, "ADBE Ramp",
            [[1, p1], [2, c1], [3, p2], [4, c2], [5, forme], [6, 12]]);
    }

    function lierCouleur(calque, reglage) {
        var e = effet(calque, "ADBE Fill");
        e.property("ADBE Fill-0002").expression =
            "thisComp.layer(\"R\u00c9GLAGES\").effect(\"" + reglage + "\")(1)";
    }

    function solide(comp, nom, w, h) {
        return comp.layers.addSolid([0, 0, 0], nom, Math.round(w), Math.round(h), 1, DUR);
    }

    function trace(sommets, entrees, sorties) {
        var s = new Shape(), i, z = [];
        for (i = 0; i < sommets.length; i++) { z.push([0, 0]); }
        s.vertices = sommets;
        s.inTangents = entrees || z;
        s.outTangents = sorties || z;
        s.closed = true;
        return s;
    }

    // Gelule d'axe A-B (deux points) et d'epaisseur e.
    function gelule(ax, ay, bx, by, e) {
        var L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        var ux = (bx - ax) / L, uy = (by - ay) / L, r = e / 2, k = r * 0.5523;
        var nx = -uy, ny = ux;
        function p(ox, oy, n, u) { return [ox + nx * n + ux * u, oy + ny * n + uy * u]; }
        function v(n, u) { return [nx * n + ux * u, ny * n + uy * u]; }
        return trace(
            [p(ax, ay, -r, 0), p(bx, by, -r, 0), p(bx, by, 0, r), p(bx, by, r, 0), p(ax, ay, r, 0), p(ax, ay, 0, -r)],
            [v(0, -k), [0, 0], v(-k, 0), v(0, k), [0, 0], v(k, 0)],
            [[0, 0], v(0, k), v(k, 0), [0, 0], v(0, -k), v(-k, 0)]
        );
    }

    function rect(x1, y1, x2, y2) {
        return trace([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]);
    }

    // Rectangle a coins arrondis : rg = rayon a gauche, rd = rayon a droite.
    function plaque(x1, y1, x2, y2, rg, rd) {
        var a = rg * 0.5523, b = rd * 0.5523;
        return trace(
            [[x1 + rg, y1], [x2 - rd, y1], [x2, y1 + rd], [x2, y2 - rd], [x2 - rd, y2], [x1 + rg, y2], [x1, y2 - rg], [x1, y1 + rg]],
            [[-a, 0], [0, 0], [0, -b], [0, 0], [b, 0], [0, 0], [0, a], [0, 0]],
            [[0, 0], [b, 0], [0, 0], [0, b], [0, 0], [-a, 0], [0, 0], [0, -a]]
        );
    }

    function masque(calque, forme) {
        var m = calque.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        m.maskMode = MaskMode.ADD;
        if (forme) { m.property("ADBE Mask Shape").setValue(forme); }
        return m;
    }

    // Groupe de formes : une ou plusieurs courbes + un aplat.
    function formes(calque, nom, courbes, couleur) {
        var g = calque.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        g.name = nom;
        var i, c = g.property("ADBE Vectors Group"), q;
        for (i = 0; i < courbes.length; i++) {
            q = c.addProperty("ADBE Vector Shape - Group");
            q.property("ADBE Vector Shape").setValue(courbes[i]);
        }
        q = c.addProperty("ADBE Vector Graphic - Fill");
        q.property("ADBE Vector Fill Color").setValue(couleur);
        q.property("ADBE Vector Fill Rule").setValue(2);
    }

    function texte(comp, nom, contenu, o) {
        var l = comp.layers.addText(contenu);
        l.name = nom;
        var p = l.property("ADBE Text Properties").property("ADBE Text Document");
        var d = p.value;
        d.resetCharStyle();
        d.font = o.police;
        d.fontSize = o.corps;
        d.applyStroke = false;
        d.applyFill = true;
        d.fillColor = o.couleur;
        d.tracking = o.approche || 0;
        d.justification = o.droite ? ParagraphJustification.RIGHT_JUSTIFY :
            (o.gauche ? ParagraphJustification.LEFT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY);
        p.setValue(d);
        tr(l, "Anchor Point").setValue([0, 0]);
        tr(l, "Position").setValue([o.x, o.y]);
        // Ajustement automatique : un texte trop long se reduit pour tenir dans la largeur.
        tr(l, "Scale").expression =
            "var l = thisLayer.sourceRectAtTime(thisComp.duration - 0.1, false).width;\n" +
            "var s = Math.min(" + (o.ech || 100) + ", " + o.max + " / Math.max(l, 1) * 100);\n[s, s]";
        l.motionBlur = true;
        return l;
    }

    // Les lettres montent une a une derriere un cache.
    function montee(calque, corps, t, duree) {
        masque(calque, rect(-4000, -corps * 1.12, 4000, corps * 0.32));
        var a = calque.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        a.name = "Apparition";
        a.property("ADBE Text Animator Properties").addProperty("ADBE Text Position 3D").setValue([0, corps * 1.5, 0]);
        var s = a.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        s.property("ADBE Text Range Advanced").property("ADBE Text Range Shape").setValue(2);
        cles(s.property("ADBE Text Percent Offset"), [[t, -100], [t + duree, 100]], 8, 82);
    }

    // ------------------------------------------------------------------ photo
    var COTE = 1400;

    function silhouette(dossier) {
        var c = app.project.items.addComp("Silhouette provisoire", COTE, COTE, 1, DUR, FPS);
        c.parentFolder = dossier;
        var f = solide(c, "Fond", COTE, COTE);
        degrade(f, [860, 520], [0.42, 0.45, 0.52], [860, 1700], [0.05, 0.06, 0.09], 2);
        function buste(nom, couleur, dx) {
            var s = c.layers.addShape();
            s.name = nom;
            tr(s, "Anchor Point").setValue([0, 0]);
            tr(s, "Position").setValue([700 + dx, 0]);
            formes(s, "Buste", [
                trace([[-112, 740], [112, 740], [190, 1010], [470, 1130], [590, 1500], [-590, 1500], [-470, 1130], [-190, 1010]],
                    [[0, 0], [0, 0], [-62, -28], [-70, -46], [0, -140], [0, 0], [-90, 78], [80, -30]],
                    [[0, 0], [0, 130], [80, 30], [90, 78], [0, 0], [0, -140], [70, -46], [62, -28]])
            ], couleur);
            formes(s, "T\u00eate", [
                trace([[0, 330], [188, 545], [0, 870], [-188, 545]],
                    [[-118, 0], [0, -125], [88, 0], [0, 165]],
                    [[118, 0], [0, 165], [-88, 0], [0, -125]])
            ], couleur);
        }
        buste("Liser\u00e9", [0.62, 0.66, 0.74], 7);
        buste("Silhouette", [0.085, 0.095, 0.125], 0);
        return c;
    }

    function compPhoto(d, dossier) {
        var source = null;
        if (d.photo) {
            source = app.project.importFile(new ImportOptions(d.photo));
            source.parentFolder = dossier;
        } else {
            source = silhouette(dossier);
        }
        var c = app.project.items.addComp("PHOTO \u2013 " + d.nom, COTE, COTE, 1, DUR, FPS);
        c.parentFolder = dossier;
        var l = c.layers.add(source);
        l.name = "PHOTO \u00c0 REMPLACER";
        l.startTime = 0;
        l.outPoint = DUR;
        var z = effet(l, "ADBE Slider Control", "Zoom");
        cles(z.property("ADBE Slider Control-0001"), [[0.5, 116], [STILL, 100]], 5, 80);
        // Recadrage automatique : la photo remplit toujours le carre.
        tr(l, "Scale").expression =
            "var z = effect(\"Zoom\")(1);\n" +
            "var s = Math.max(thisComp.width / thisLayer.width, thisComp.height / thisLayer.height);\n[s * z, s * z]";
        // Reflet de lumiere qui traverse la photo apres son apparition.
        var r = solide(c, "Reflet", 260, 3000);
        var m = masque(r, rect(80, -200, 180, 3200));
        m.property("ADBE Mask Feather").setValue([70, 0]);
        reglerEffet(r, "ADBE Fill", [[2, [1, 1, 1]]]);
        r.blendingMode = BlendingMode.ADD;
        tr(r, "Rotate Z").setValue(-45);
        tr(r, "Opacity").setValue(26);
        cles(tr(r, "Position"), [[2.7, [-900, 700]], [4.5, [2300, 700]]], 30, 60);
        return c;
    }

    // Formats pleins : la photo s'assombrit en bas pour la lisibilite du grand titre.
    function photoOmbree(photo, d, dossier) {
        var c = app.project.items.addComp("Photo + ombre \u2013 " + d.nom, COTE, COTE, 1, DUR, FPS);
        c.parentFolder = dossier;
        c.layers.add(photo);
        var o = solide(c, "Ombre basse", COTE, COTE);
        degrade(o, [700, 760], [1, 1, 1], [700, 1400], [0.10, 0.11, 0.15], 1);
        o.blendingMode = BlendingMode.MULTIPLY;
        return c;
    }

    // Photo devoilee par des volets diagonaux, comme le decor.
    function poserPhoto(comp, photo, x, y, cote, noir, t) {
        var p = comp.layers.add(photo), n = 6, q = 0.70710678, i;
        p.name = "PHOTO";
        tr(p, "Position").setValue([x, y]);
        tr(p, "Scale").setValue([cote / COTE * 100, cote / COTE * 100]);
        reglerEffet(p, "ADBE Tint", [[1, noir], [2, [1, 1, 1]]])
            .property("ADBE Tint-0003").expression =
            "thisComp.layer(\"R\u00c9GLAGES\").effect(\"Photo en noir et blanc\")(1) * 100";
        var ordre = [2, 0, 4, 1, 5, 3], diag = COTE / q, ep = diag / n;
        function pt(u, v) { return [(u + v) * q, (u - v) * q]; }
        for (i = 0; i < n; i++) {
            // v = distance a la diagonale ; u = avancee le long de la diagonale
            var v = -diag / 2 + ep * (i + 0.5), a = pt(-500, v), b0 = pt(-480, v), b1 = pt(diag + ep, v);
            var m = masque(p), t0 = t + ordre[i] * 0.09;
            m.name = "Volet " + (i + 1);
            cles(m.property("ADBE Mask Shape"), [
                [t0, gelule(a[0], a[1], b0[0], b0[1], ep + 6)],
                [t0 + 1.25, gelule(a[0], a[1], b1[0], b1[1], ep + 6)]
            ], 22, 80);
        }
        return p;
    }

    // ------------------------------------------------------------------ composition
    function bande(comp, f, b, i, parent) {
        var L = 2300, e = b.ep, l = solide(comp, "Bande " + (i + 1), L, e);
        masque(l, gelule(e / 2, e / 2, L - e / 2, e / 2, e));
        // la pointe arrondie est a droite du calque (sens 1) ou a gauche (sens -1)
        var tip = b.sens > 0 ? L : 0, loin = b.sens > 0 ? L - 900 : 900;
        var g = degrade(l, [tip, e / 2], C.bleu, [loin, e / 2], [0, 0, 0], 1);
        g.property("ADBE Ramp-0002").expression = "thisComp.layer(\"R\u00c9GLAGES\").effect(\"Couleur bandes\")(1)";
        l.blendingMode = BlendingMode.SCREEN;
        tr(l, "Anchor Point").setValue([tip, e / 2]);
        tr(l, "Rotate Z").setValue(45);
        tr(l, "Opacity").setValue(b.op);
        l.motionBlur = true;
        var d = -b.sens * 1500;
        l.parent = parent;
        cles(tr(l, "Position"), [[b.t, [b.x + d, b.y + d]], [b.t + 1.9, [b.x, b.y]]], 10, 90);
    }

    // Trait de lumiere qui traverse l'image en diagonale pendant l'ouverture.
    function trait(comp, nom, x, y, L, e, reglage, t, duree) {
        var l = solide(comp, nom, L, e), d = comp.width + comp.height;
        masque(l, gelule(e / 2, e / 2, L - e / 2, e / 2, e));
        lierCouleur(l, reglage);
        tr(l, "Rotate Z").setValue(45);
        l.motionBlur = true;
        cles(tr(l, "Position"), [[t, [x - d * 0.62, y - d * 0.62]], [t + duree, [x + d * 0.62, y + d * 0.62]]], 35, 35);
        l.outPoint = t + duree + 0.1;
    }

    function dessinerLogo(comp, f) {
        var l = comp.layers.addShape(), i;
        l.name = "LOGO M\u00e9dicis Immobilier Neuf";
        for (i = 0; i < LOGO.length; i++) {
            var cs = [], j;
            for (j = 0; j < LOGO[i].c.length; j++) {
                cs.push(trace(LOGO[i].c[j][0], LOGO[i].c[j][1], LOGO[i].c[j][2]));
            }
            formes(l, LOGO[i].n, cs, LOGO[i].o ? C.orange : C.blanc);
        }
        var s = f.logo.l / 452.23 * 100;
        tr(l, "Anchor Point").setValue([0, 0]);
        tr(l, "Scale").setValue([s, s]);
        cles(tr(l, "Opacity"), [[0.5, 0], [1.4, 100]], 15, 70);
        cles(tr(l, "Position"), [[0.5, [f.logo.x - 36, f.logo.y - 36]], [1.7, [f.logo.x, f.logo.y]]], 10, 90);
    }

    function reglages(comp, couleurs) {
        var reg = comp.layers.addNull(DUR), i;
        reg.name = "R\u00c9GLAGES";
        for (i = 0; i < couleurs.length; i++) {
            effet(reg, "ADBE Color Control", couleurs[i][0]).property("ADBE Color Control-0001").setValue(couleurs[i][1]);
        }
        effet(reg, "ADBE Checkbox Control", "Photo en noir et blanc").property("ADBE Checkbox Control-0001").setValue(1);
        return reg;
    }

    // Panneau Objets graphiques essentiels : tous les champs au meme endroit.
    function exposer(comp, reg, titre, textes, couleurs) {
        var i, fx = reg.property("ADBE Effect Parade");
        reg.moveToBeginning();
        reg.enabled = false;
        try {
            comp.motionGraphicsTemplateName = titre;
            for (i = 0; i < textes.length; i++) {
                textes[i][0].property("ADBE Text Properties").property("ADBE Text Document")
                    .addToMotionGraphicsTemplateAs(comp, textes[i][1]);
            }
            fx.property("Photo en noir et blanc").property("ADBE Checkbox Control-0001")
                .addToMotionGraphicsTemplateAs(comp, "Photo en noir et blanc");
            for (i = 0; i < couleurs.length; i++) {
                fx.property(couleurs[i]).property("ADBE Color Control-0001").addToMotionGraphicsTemplateAs(comp, couleurs[i]);
            }
        } catch (err) { /* version sans ce panneau : les calques restent modifiables */ }
    }

    function capitales(t) {
        var a = "\u00e0\u00e2\u00e4\u00e7\u00e9\u00e8\u00ea\u00eb\u00ee\u00ef\u00f4\u00f6\u00f9\u00fb\u00fc\u0153", b = "\u00c0\u00c2\u00c4\u00c7\u00c9\u00c8\u00ca\u00cb\u00ce\u00cf\u00d4\u00d6\u00d9\u00db\u00dc\u0152", r = "", i, k;
        for (i = 0; i < t.length; i++) {
            k = a.indexOf(t.charAt(i));
            r += k < 0 ? t.charAt(i).toUpperCase() : b.charAt(k);
        }
        return r;
    }

    // Coupe la legende en deux lignes a l'espace qui raccourcit le plus la ligne longue.
    function deuxLignes(t) {
        var i, m, best = t.length, k = -1;
        for (i = 1; i < t.length - 1; i++) {
            m = Math.max(i, t.length - i - 1);
            if (t.charAt(i) === " " && m < best) { best = m; k = i; }
        }
        return (k < 0 || t.length < 14) ? [t] : [t.substring(0, k), t.substring(k + 1)];
    }

    // Aplat aux dimensions de la composition, lie a une couleur des REGLAGES.
    function aplat(comp, nom, reglage, opacite) {
        var l = solide(comp, nom, comp.width, comp.height);
        lierCouleur(l, reglage);
        tr(l, "Opacity").setValue(opacite);
        return l;
    }

    // Halo bleu nuit tres fondu : pose le logo et le bandeau dans la scene, sans cadre.
    function voile(comp, nom, reglage, x1, y1, x2, y2, fondu, op) {
        var l = solide(comp, nom, comp.width, comp.height);
        lierCouleur(l, reglage);
        masque(l, rect(x1, y1, x2, y2)).property("ADBE Mask Feather").setValue([fondu, fondu]);
        cles(tr(l, "Opacity"), [[0, 0], [1.1, op]], 20, 70);
    }

    function construireBandeau(d, photo, dossier) {
        var f = BANDEAU, i, l, m, T1 = 0.95, T2 = 1.85;
        var comp = app.project.items.addComp("TROPH\u00c9E bandeau \u2013 " + d.nom, f.w, f.h, 1, DUR, FPS);
        comp.parentFolder = dossier;
        comp.bgColor = [0, 0, 0];
        comp.motionBlur = true;
        comp.shutterAngle = 180;
        var reg = reglages(comp, [["Couleur accent", C.jaune], ["Couleur bandes", C.bleu],
            ["Couleur agence", C.ciel], ["Couleur nuit", f.nuit]]);

        if (d.scene) {
            var src = app.project.importFile(new ImportOptions(d.scene));
            src.parentFolder = dossier;
            l = comp.layers.add(src);
            l.name = "SC\u00c8NE (image ou vid\u00e9o)";
            l.startTime = 0;
            if (l.outPoint > DUR || !src.duration) { l.outPoint = DUR; }
            tr(l, "Scale").expression =
                "var s = Math.max(thisComp.width / thisLayer.width, thisComp.height / thisLayer.height) * 100;\n[s, s]";
        }

        voile(comp, "Voile logo", "Couleur bandes", -900, -900, 520, 190, 560, 78);
        voile(comp, "Voile bandeau", "Couleur nuit", -500, 800, 1000, 1700, 460, 66);

        // Verre depoli : ce calque d'effets floute la scene sous la plaque.
        function ouvrir(calque) {
            cles(masque(calque).property("ADBE Mask Shape"), [
                [T1, rect(f.x2 - 3, f.y1, f.x2 - 1, f.y2)],
                [T1 + 1.0, rect(f.x2 - 3, f.y1, f.x3 + 1, f.y2)]
            ], 15, 85);
            calque.inPoint = T1;
        }
        var flou = solide(comp, "Verre d\u00e9poli (flou)", f.w, f.h);
        flou.adjustmentLayer = true;
        reglerEffet(flou, "ADBE Gaussian Blur 2", [[1, 60], [3, 1]]);
        ouvrir(flou);
        ouvrir(aplat(comp, "Plaque", "Couleur nuit", 74));

        // Bandes diagonales translucides, contenues dans la plaque.
        var B = [[600, 816, 26, 0], [806, 846, 36, 0.12], [500, 966, 22, 0.2], [880, 744, 24, 0.28]];
        for (i = 0; i < B.length; i++) {
            l = aplat(comp, "Bande " + (i + 1), "Couleur bandes", B[i][2]);
            m = masque(l);
            cles(m.property("ADBE Mask Shape"), [
                [T1 + B[i][3], gelule(B[i][0] - 1300, B[i][1] - 1300, B[i][0] - 620, B[i][1] - 620, 62)],
                [T1 + B[i][3] + 1.7, gelule(B[i][0] - 1300, B[i][1] - 1300, B[i][0], B[i][1], 62)]
            ], 10, 88);
            masque(l, rect(f.x2 - 3, f.y1, f.x3 + 1, f.y2)).maskMode = MaskMode.INTERSECT;
        }

        // Photo a gauche, coins gauches arrondis.
        var cote = f.x2 - f.x1, k = COTE / cote;
        var p = poserPhoto(comp, photo, f.x1 + cote / 2, f.y1 + cote / 2, cote, f.nuit, 0.25);
        m = masque(p, plaque(0, 0, COTE, COTE, f.r * k, 1));
        m.name = "Coins arrondis";
        m.maskMode = MaskMode.INTERSECT;

        // Bloc performance.
        l = aplat(comp, "Bloc performance", "Couleur accent", 100);
        cles(masque(l).property("ADBE Mask Shape"), [
            [T2, plaque(f.x3, f.y1, f.x3 + 3, f.y2, 1, 1)],
            [T2 + 0.95, plaque(f.x3, f.y1, f.x4, f.y2, 1, f.r)]
        ], 15, 85);
        l.inPoint = T2;

        dessinerLogo(comp, f);

        var gx = f.x2 + 48, large = f.x3 - gx - 40, cx = (f.x3 + f.x4) / 2, lb = f.x4 - f.x3 - 40;
        var titre = texte(comp, "TITRE (F\u00e9licitations / Gagnant)", capitales(d.titre), {
            police: "Poppins-SemiBold", corps: f.titre.corps, couleur: C.jaune, approche: 180,
            gauche: true, x: gx, y: f.titre.y, max: large });
        montee(titre, f.titre.corps, 1.55, 1.2);
        lierCouleur(titre, "Couleur accent");
        var nom = texte(comp, "PR\u00c9NOM NOM", d.nom, {
            police: "Poppins-SemiBold", corps: f.nom.corps, couleur: C.blanc, approche: -15,
            gauche: true, x: gx - 3, y: f.nom.y, max: large });
        montee(nom, f.nom.corps, 1.75, 1.3);
        var agence = texte(comp, "AGENCE (ville)", d.agence, {
            police: "Poppins-Regular", corps: f.agence.corps, couleur: C.ciel,
            gauche: true, x: gx, y: f.agence.y, max: large });
        montee(agence, f.agence.corps, 2.0, 1.2);
        lierCouleur(agence, "Couleur agence");

        var champs = [[titre, "Titre"], [nom, "Pr\u00e9nom Nom"], [agence, "Agence (ville)"]];
        var chiffre = texte(comp, "PERFORMANCE \u2013 chiffre", d.chiffre, {
            police: "Poppins-Bold", corps: f.chiffre.corps, couleur: f.nuit, approche: -30,
            x: cx, y: f.chiffre.y, max: lb });
        montee(chiffre, f.chiffre.corps, 2.4, 1.0);
        lierCouleur(chiffre, "Couleur nuit");
        champs.push([chiffre, "Performance : chiffre"]);
        var lignes = deuxLignes(d.legende);
        for (i = 0; i < lignes.length; i++) {
            l = texte(comp, "PERFORMANCE \u2013 l\u00e9gende " + (i + 1), lignes[i], {
                police: "Poppins-Medium", corps: f.legende.corps, couleur: f.nuit,
                x: cx, y: f.legende.y + i * f.legende.pas, max: lb });
            montee(l, f.legende.corps, 2.65 + i * 0.15, 1.0);
            lierCouleur(l, "Couleur nuit");
            champs.push([l, "Performance : l\u00e9gende " + (i + 1)]);
        }
        exposer(comp, reg, "M\u00e9dicis \u2013 Troph\u00e9e bandeau", champs,
            ["Couleur accent", "Couleur bandes", "Couleur agence", "Couleur nuit"]);
        return comp;
    }

    function construire(cle, d, photo, dossier) {
        var f = FORMATS[cle], i;
        var comp = app.project.items.addComp("TROPH\u00c9E " + cle + " \u2013 " + d.nom, f.w, f.h, 1, DUR, FPS);
        comp.parentFolder = dossier;
        comp.bgColor = [0, 0, 0];
        comp.motionBlur = true;
        comp.shutterAngle = 180;

        // Calque de reglages : change une couleur, tout suit.
        var reg = reglages(comp, [["Couleur accent", C.jaune], ["Couleur bandes", C.bleu], ["Couleur agence", C.ciel]]);

        var fond = solide(comp, "Fond", f.w, f.h);
        degrade(fond, [f.photo.x, f.photo.y], [0.030, 0.055, 0.115], [f.photo.x, f.photo.y + f.h * 0.62], C.noir, 2);

        var der = comp.layers.addNull(DUR);
        der.name = "D\u00e9rive des bandes";
        tr(der, "Anchor Point").setValue([0, 0]);
        tr(der, "Position").setValue([0, 0]);
        for (i = 0; i < f.bandes.length; i++) { bande(comp, f, f.bandes[i], i, der); }
        cles(tr(der, "Position"), [[0, [0, 0]], [STILL, [26, 26]]], 20, 60);

        poserPhoto(comp, photo, f.photo.x, f.photo.y, f.photo.c, [0.012, 0.018, 0.035], 0.75);

        trait(comp, "Trait accent", f.photo.x - f.photo.c * 0.30, f.photo.y + f.photo.c * 0.24, 620, 16, "Couleur accent", 0.35, 1.25);
        trait(comp, "Trait bleu", f.photo.x + f.photo.c * 0.34, f.photo.y - f.photo.c * 0.20, 820, 40, "Couleur bandes", 0.5, 1.35);

        dessinerLogo(comp, f);

        var perfN = texte(comp, "PERFORMANCE \u2013 chiffre", d.chiffre, {
            police: "Poppins-Medium", corps: f.perf.corps, couleur: C.jaune, approche: -30,
            droite: true, x: f.perf.x, y: f.perf.y, max: f.perf.max });
        montee(perfN, f.perf.corps, 3.0, 1.1);
        lierCouleur(perfN, "Couleur accent");
        var perfL = texte(comp, "PERFORMANCE \u2013 l\u00e9gende", d.legende, {
            police: "Poppins-Regular", corps: f.perf.leg, couleur: C.blanc,
            droite: true, x: f.perf.x, y: f.perf.y + f.perf.dy, max: f.perf.max });
        montee(perfL, f.perf.leg, 3.25, 1.3);

        var agence = texte(comp, "AGENCE (ville)", d.agence, {
            police: "Poppins-Regular", corps: f.agence.corps, couleur: C.ciel, approche: 10,
            x: f.w / 2, y: f.agence.y, max: f.agence.max });
        montee(agence, f.agence.corps, 2.6, 1.3);
        lierCouleur(agence, "Couleur agence");
        var nom = texte(comp, "PR\u00c9NOM NOM", d.nom, {
            police: "Poppins-Medium", corps: f.nom.corps, couleur: C.blanc, approche: -10,
            x: f.w / 2, y: f.nom.y, max: f.nom.max });
        montee(nom, f.nom.corps, 2.3, 1.4);

        var titre = texte(comp, "TITRE (F\u00e9licitations / Gagnant)", d.titre, {
            police: "Poppins-Medium", corps: 200, couleur: C.jaune, approche: -40,
            x: f.w / 2, y: f.titre.y, max: f.titre.max, ech: f.titre.ech });
        montee(titre, 200, 1.45, 1.6);
        lierCouleur(titre, "Couleur accent");

        exposer(comp, reg, "M\u00e9dicis \u2013 Troph\u00e9e " + cle, [
            [titre, "Titre"], [nom, "Pr\u00e9nom Nom"], [agence, "Agence (ville)"],
            [perfN, "Performance : chiffre"], [perfL, "Performance : l\u00e9gende"]
        ], ["Couleur accent", "Couleur bandes", "Couleur agence"]);
        return comp;
    }

    // ------------------------------------------------------------------ lancement
    var d = $.global.MEDICIS_TROPHEE || saisir();
    if (!d) { return; }
    if (!d.formats.length) { alert("Choisissez au moins un format."); return; }
    if (!app.project) { app.newProject(); }
    app.beginUndoGroup("Troph\u00e9e M\u00e9dicis");
    try {
        app.project.bitsPerChannel = 16;
        var dossier = app.project.items.addFolder("Troph\u00e9e \u2013 " + d.nom);
        var photo = compPhoto(d, dossier), i, premiere = null, c, ombree = null;
        for (i = 0; i < d.formats.length; i++) {
            if (d.formats[i] === "bandeau") {
                c = construireBandeau(d, photo, dossier);
            } else {
                ombree = ombree || photoOmbree(photo, d, dossier);
                c = construire(d.formats[i], d, ombree, dossier);
            }
            if (!premiere) { premiere = c; }
        }
        premiere.openInViewer();
        try { premiere.openInEssentialGraphics(); } catch (e1) { }
        // app.fonts n'existe qu'a partir d'After Effects 2024.
        if (app.fonts && !app.fonts.getFontsByPostScriptName("Poppins-Medium").length) {
            alert("La police Poppins n'est pas install\u00e9e. Installez les fichiers du dossier \u00ab polices \u00bb, relancez After Effects puis le script.");
        }
    } catch (err) {
        alert("Erreur : " + err.toString() + (err.line ? " (ligne " + err.line + ")" : ""));
    } finally {
        app.endUndoGroup();
    }
})();
