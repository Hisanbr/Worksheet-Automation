#target illustrator

try {

    if (app.selection.length === 0) {
        alert("Select text objects first.");
        throw "stop";
    }

    var targetLetter = prompt("Target letter:", "অ");
    if (!targetLetter) throw "stop";

    var copyCount = parseInt(
        prompt("How many copies?", "5"),
        10
    );

    if (isNaN(copyCount) || copyCount < 1) {
        alert("Invalid copy count.");
        throw "stop";
    }

    var textFrames = [];

    for (var i = 0; i < app.selection.length; i++) {

        if (app.selection[i].typename === "TextFrame") {
            textFrames.push(app.selection[i]);
        }

    }

    if (textFrames.length === 0) {
        alert("No text objects selected.");
        throw "stop";
    }

    if (copyCount > textFrames.length) {
        alert(
            "Copies requested: " + copyCount +
            "\nSelected objects: " + textFrames.length
        );
        throw "stop";
    }

    var letters = [
        "অ","আ","ই","ঈ","উ","ঊ","ঋ","এ","ঐ","ও","ঔ",
        "ক","খ","গ","ঘ","ঙ",
        "চ","ছ","জ","ঝ","ঞ",
        "ট","ঠ","ড","ঢ","ণ",
        "ত","থ","দ","ধ","ন",
        "প","ফ","ব","ভ","ম",
        "য","র","ল","শ","ষ","স","হ",
        "ড়","ঢ়","য়"
    ];

    // Remove target from filler pool
    var fillerPool = [];

    for (var i = 0; i < letters.length; i++) {
        if (letters[i] !== targetLetter) {
            fillerPool.push(letters[i]);
        }
    }

    // Shuffle filler pool
    for (var i = fillerPool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = fillerPool[i];
        fillerPool[i] = fillerPool[j];
        fillerPool[j] = tmp;
    }

    // ------------------------------------------------
    // FARTHEST-POINT TARGET PLACEMENT
    // ------------------------------------------------

    var targetIndices = [];

    // first target = random
    targetIndices.push(
        Math.floor(Math.random() * textFrames.length)
    );

    while (targetIndices.length < copyCount) {

        var bestIndex = -1;
        var bestScore = -1;

        for (var i = 0; i < textFrames.length; i++) {

            var alreadyChosen = false;

            for (var k = 0; k < targetIndices.length; k++) {
                if (targetIndices[k] === i) {
                    alreadyChosen = true;
                    break;
                }
            }

            if (alreadyChosen) continue;

            var nearestDistance = 999999999;

            for (var k = 0; k < targetIndices.length; k++) {

                var a = textFrames[i];
                var b = textFrames[targetIndices[k]];

                var dx = a.left - b.left;
                var dy = a.top - b.top;

                var dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < nearestDistance) {
                    nearestDistance = dist;
                }
            }

            if (nearestDistance > bestScore) {
                bestScore = nearestDistance;
                bestIndex = i;
            }
        }

        targetIndices.push(bestIndex);
    }

    // ------------------------------------------------
    // BUILD OUTPUT
    // ------------------------------------------------

    var output = [];

    for (var i = 0; i < textFrames.length; i++) {
        output.push(null);
    }

    // Place targets
    for (var i = 0; i < targetIndices.length; i++) {
        output[targetIndices[i]] = targetLetter;
    }

    // Fill remaining positions
    var fillerIndex = 0;

    for (var i = 0; i < output.length; i++) {

        if (output[i] === null) {

            output[i] =
                fillerPool[
                    fillerIndex % fillerPool.length
                ];

            fillerIndex++;
        }
    }

    // ------------------------------------------------
    // APPLY
    // ------------------------------------------------

    for (var i = 0; i < textFrames.length; i++) {
        textFrames[i].contents = output[i];
    }

    alert(
        "Done!\n\n" +
        "Target: " + targetLetter +
        "\nCopies: " + copyCount +
        "\nObjects: " + textFrames.length
    );

}
catch(e) {}