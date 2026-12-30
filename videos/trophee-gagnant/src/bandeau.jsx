// MEDICIS IMMOBILIER NEUF - Bandeau trophee (a incruster sur une image ou une video)
// Construit un projet After Effects natif (calques texte, formes et masques modifiables).
// Utilisation : Fichier > Scripts > Executer le fichier de script...
// Compatible After Effects 2020 et plus, en francais comme en anglais.
(function () {
    var LOGO = /*__LOGO__*/null;

    var FPS = 30, DUR = 12;
    // Les cotillons explosent quand le nom apparait (image 52).
    var EXPLOSION = 52 / 30;
    // Le bandeau est entierement pose a STILL ; les cotillons finissent de tomber ensuite.
    var STILL = 7;

    var C = {
        bleu: [0.216, 0.380, 0.678],   // #3761ad
        jaune: [0.886, 0.871, 0.243],  // #e2de3e
        orange: [0.918, 0.396, 0.239], // #ea653d
        ciel: [0.690, 0.773, 0.918],
        blanc: [1, 1, 1]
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

    // Les images de cotillons (sequences PNG, 30 i/s) sont dans le dossier « cotillons », a cote du script.
    function fichierCotillons(couche) {
        var f = new File(new File($.fileName).parent.fsName + "/cotillons/" + couche + "/" + couche + "_0000.png");
        return f.exists ? f : null;
    }

    // ------------------------------------------------------------------ saisie
    function saisir() {
        var w = new Window("dialog", "Médicis – Bandeau trophée");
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
        var titre = champ("Titre", "Félicitations");
        var gt = w.add("group");
        gt.alignment = "right";
        function raccourci(mot) {
            var b = gt.add("button", undefined, mot);
            b.onClick = function () { titre.text = mot; };
        }
        raccourci("Félicitations");
        raccourci("Gagnant");
        raccourci("Gagnante");
        var nom = champ("Prénom Nom", "Camille Durand");
        var agence = champ("Agence (ville)", "Agence de Lyon");
        var chiffre = champ("Performance : chiffre", "22");
        var legende = champ("Performance : légende", "contacts pour une VB");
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
        var gs = w.add("group");
        var ls = gs.add("statictext", undefined, "Scène (fond)");
        ls.preferredSize.width = 150;
        var bs = gs.add("button", undefined, "Choisir...");
        var ns = gs.add("statictext", undefined, "aucune (fond transparent)");
        ns.preferredSize.width = 210;
        var scene = null;
        bs.onClick = function () {
            var f = File.openDialog("Image ou vidéo de fond");
            if (f) { scene = f; ns.text = decodeURI(f.name); }
        };
        var gc = w.add("group");
        var lc = gc.add("statictext", undefined, "Cotillons");
        lc.preferredSize.width = 150;
        var trouves = fichierCotillons("arriere") !== null && fichierCotillons("avant") !== null;
        var cc = gc.add("checkbox", undefined, trouves ? "explosion à l'apparition du nom" : "fichiers absents (dossier « cotillons »)");
        cc.value = trouves;
        cc.enabled = trouves;
        var ga = w.add("group");
        ga.alignment = "right";
        ga.add("button", undefined, "Annuler", { name: "cancel" });
        ga.add("button", undefined, "Créer le bandeau", { name: "ok" });
        if (w.show() !== 1) { return null; }
        return {
            cotillons: cc.value, scene: scene, titre: titre.text, nom: nom.text, agence: agence.text,
            chiffre: chiffre.text, legende: legende.text, photo: photo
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
            "thisComp.layer(\"RÉGLAGES\").effect(\"" + reglage + "\")(1)";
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
    var avertissements = [];

    // Un fichier refuse par After Effects (WebP, HEIC...) ne doit pas bloquer la creation.
    function importer(fichier, quoi, dossier) {
        try {
            var item = app.project.importFile(new ImportOptions(fichier));
            item.parentFolder = dossier;
            return item;
        } catch (err) {
            avertissements.push(quoi + " : After Effects n'a pas pu importer ce fichier. " +
                "Convertissez-le en JPG, PNG ou MP4, puis ajoutez-le ou relancez le script.");
            return null;
        }
    }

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
            formes(s, "Tête", [
                trace([[0, 330], [188, 545], [0, 870], [-188, 545]],
                    [[-118, 0], [0, -125], [88, 0], [0, 165]],
                    [[118, 0], [0, 165], [-88, 0], [0, -125]])
            ], couleur);
        }
        buste("Liseré", [0.62, 0.66, 0.74], 7);
        buste("Silhouette", [0.085, 0.095, 0.125], 0);
        return c;
    }

    function compPhoto(d, dossier) {
        var source = d.photo ? importer(d.photo, "Photo", dossier) : null;
        if (!source) { source = silhouette(dossier); }
        var c = app.project.items.addComp("PHOTO – " + d.nom, COTE, COTE, 1, DUR, FPS);
        c.parentFolder = dossier;
        var l = c.layers.add(source);
        l.name = "PHOTO À REMPLACER";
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

    // Photo devoilee par des volets diagonaux, comme le decor.
    function poserPhoto(comp, photo, x, y, cote, noir, t) {
        var p = comp.layers.add(photo), n = 6, q = 0.70710678, i;
        p.name = "PHOTO";
        tr(p, "Position").setValue([x, y]);
        tr(p, "Scale").setValue([cote / COTE * 100, cote / COTE * 100]);
        reglerEffet(p, "ADBE Tint", [[1, noir], [2, [1, 1, 1]]])
            .property("ADBE Tint-0003").expression =
            "thisComp.layer(\"RÉGLAGES\").effect(\"Photo en noir et blanc\")(1) * 100";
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
    function dessinerLogo(comp, f) {
        var l = comp.layers.addShape(), i;
        l.name = "LOGO Médicis Immobilier Neuf";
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
        reg.name = "RÉGLAGES";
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
        var a = "àâäçéèêëîïôöùûüœ", b = "ÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ", r = "", i, k;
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

    // couche : "arriere" (sous le verre depoli du bandeau) ou "avant" (gros plans flous, au-dessus).
    function poserCotillons(comp, couche, dossier) {
        var f = fichierCotillons(couche), src;
        if (!f) { return; }
        try {
            var o = new ImportOptions(f);
            o.sequence = true;
            o.forceAlphabetical = false;
            src = app.project.importFile(o);
            src.name = "Cotillons " + couche;
            src.parentFolder = dossier;
            src.mainSource.conformFrameRate = FPS;
        } catch (err) {
            avertissements.push("Cotillons : import impossible (" + err.toString() + ").");
            return;
        }
        // Jamais de cotillons sur fond opaque : on previent au lieu de les poser.
        if (!src.mainSource.hasAlpha) {
            avertissements.push("Cotillons : After Effects ne voit pas la transparence de ces images. Ils n'ont pas été ajoutés.");
            return;
        }
        src.mainSource.alphaMode = AlphaMode.STRAIGHT;
        var l = comp.layers.add(src);
        l.name = "COTILLONS " + (couche === "avant" ? "premier plan" : "arrière-plan");
        l.startTime = EXPLOSION;
    }

    // Scene video plus courte que le bandeau : on fige sa derniere image.
    function prolonger(l, src) {
        try {
            var fin = src.duration - src.frameDuration;
            l.timeRemapEnabled = true;
            var p = l.property("ADBE Time Remapping");
            p.setValueAtTime(fin, fin);
            p.removeKey(p.numKeys);
            l.outPoint = DUR;
        } catch (err) { /* la scene s'arrete simplement plus tot */ }
    }

    function construireBandeau(d, photo, dossier) {
        var f = BANDEAU, i, l, m, T1 = 0.9, T2 = 1.8;
        var comp = app.project.items.addComp("BANDEAU TROPHÉE – " + d.nom, f.w, f.h, 1, DUR, FPS);
        comp.parentFolder = dossier;
        comp.bgColor = [0, 0, 0];
        comp.motionBlur = true;
        comp.shutterAngle = 180;
        var reg = reglages(comp, [["Couleur accent", C.jaune], ["Couleur bandes", C.bleu],
            ["Couleur agence", C.ciel], ["Couleur nuit", f.nuit]]);

        var src = d.scene ? importer(d.scene, "Scène", dossier) : null;
        if (src) {
            l = comp.layers.add(src);
            l.name = "SCÈNE (image ou vidéo)";
            l.startTime = 0;
            if (!src.duration || src.duration >= DUR) { l.outPoint = DUR; } else { prolonger(l, src); }
            tr(l, "Scale").expression =
                "var s = Math.max(thisComp.width / thisLayer.width, thisComp.height / thisLayer.height) * 100;\n[s, s]";
        }

        voile(comp, "Voile logo", "Couleur bandes", -900, -900, 520, 190, 560, 78);
        voile(comp, "Voile bandeau", "Couleur nuit", -500, 800, 1000, 1700, 460, 66);

        if (d.cotillons) { poserCotillons(comp, "arriere", dossier); }

        // Verre depoli : ce calque d'effets floute la scene sous la plaque.
        function ouvrir(calque) {
            cles(masque(calque).property("ADBE Mask Shape"), [
                [T1, rect(f.x2 - 3, f.y1, f.x2 - 1, f.y2)],
                [T1 + 1.0, rect(f.x2 - 3, f.y1, f.x3 + 1, f.y2)]
            ], 15, 85);
            calque.inPoint = T1;
        }
        var flou = solide(comp, "Verre dépoli (flou)", f.w, f.h);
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
        var titre = texte(comp, "TITRE (Félicitations / Gagnant)", capitales(d.titre), {
            police: "Poppins-SemiBold", corps: f.titre.corps, couleur: C.jaune, approche: 180,
            gauche: true, x: gx, y: f.titre.y, max: large });
        montee(titre, f.titre.corps, 1.55, 1.2);
        lierCouleur(titre, "Couleur accent");
        var nom = texte(comp, "PRÉNOM NOM", d.nom, {
            police: "Poppins-SemiBold", corps: f.nom.corps, couleur: C.blanc, approche: -15,
            gauche: true, x: gx - 3, y: f.nom.y, max: large });
        montee(nom, f.nom.corps, 1.75, 1.3);
        var agence = texte(comp, "AGENCE (ville)", d.agence, {
            police: "Poppins-Regular", corps: f.agence.corps, couleur: C.ciel,
            gauche: true, x: gx, y: f.agence.y, max: large });
        montee(agence, f.agence.corps, 2.0, 1.2);
        lierCouleur(agence, "Couleur agence");

        var champs = [[titre, "Titre"], [nom, "Prénom Nom"], [agence, "Agence (ville)"]];
        var chiffre = texte(comp, "PERFORMANCE – chiffre", d.chiffre, {
            police: "Poppins-Bold", corps: f.chiffre.corps, couleur: f.nuit, approche: -30,
            x: cx, y: f.chiffre.y, max: lb });
        montee(chiffre, f.chiffre.corps, 2.4, 1.0);
        lierCouleur(chiffre, "Couleur nuit");
        champs.push([chiffre, "Performance : chiffre"]);
        var lignes = deuxLignes(d.legende);
        for (i = 0; i < lignes.length; i++) {
            l = texte(comp, "PERFORMANCE – légende " + (i + 1), lignes[i], {
                police: "Poppins-Medium", corps: f.legende.corps, couleur: f.nuit,
                x: cx, y: f.legende.y + i * f.legende.pas, max: lb });
            montee(l, f.legende.corps, 2.65 + i * 0.15, 1.0);
            lierCouleur(l, "Couleur nuit");
            champs.push([l, "Performance : légende " + (i + 1)]);
        }
        if (d.cotillons) { poserCotillons(comp, "avant", dossier); }
        exposer(comp, reg, "Médicis – Bandeau trophée", champs,
            ["Couleur accent", "Couleur bandes", "Couleur agence", "Couleur nuit"]);
        return comp;
    }

    // ------------------------------------------------------------------ lancement
    var d = $.global.MEDICIS_BANDEAU || saisir();
    if (!d) { return; }
    if (!app.project) { app.newProject(); }
    var bandeau = null, i;
    app.beginUndoGroup("Bandeau trophée Médicis");
    try {
        app.project.bitsPerChannel = 16;
        var dossier = app.project.items.addFolder("Bandeau trophée – " + d.nom);
        bandeau = construireBandeau(d, compPhoto(d, dossier), dossier);
    } catch (err) {
        alert("Le bandeau n'a pas pu être créé.\n" + err.toString() + (err.line ? "\nLigne " + err.line : ""));
    } finally {
        app.endUndoGroup();
    }
    if (!bandeau) { return; }
    bandeau.openInViewer();
    try { bandeau.openInEssentialGraphics(); } catch (e1) { /* panneau absent : sans consequence */ }
    // app.fonts n'existe qu'a partir d'After Effects 2024.
    if (app.fonts) {
        var polices = ["Poppins-Regular", "Poppins-Medium", "Poppins-SemiBold", "Poppins-Bold"], absentes = [];
        for (i = 0; i < polices.length; i++) {
            if (!app.fonts.getFontsByPostScriptName(polices[i]).length) { absentes.push(polices[i]); }
        }
        if (absentes.length) {
            avertissements.push("Polices à installer (dossier « polices ») : " + absentes.join(", ") + ". Relancez ensuite After Effects.");
        }
    }
    alert("Bandeau créé : composition « " + bandeau.name + " »." +
        (avertissements.length ? "\n\nÀ corriger :\n\n" + avertissements.join("\n\n") : ""));
})();
