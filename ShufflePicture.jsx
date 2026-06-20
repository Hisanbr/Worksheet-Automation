#target illustrator

if (app.documents.length === 0) {
    alert("Open a document first.");
}
else {

    var sel = app.selection;

    if (sel.length < 2) {
        alert("Select at least 2 objects.");
    }
    else {

        var positions = [];
        var rowHeight = 150; // adjust if needed

        for (var i = 0; i < sel.length; i++) {

            var b = sel[i].visibleBounds;

            var cx = (b[0] + b[2]) / 2;
            var cy = (b[1] + b[3]) / 2;

            positions.push({
                x: cx,
                y: cy,
                row: Math.round(cy / rowHeight)
            });
        }

        var assigned = [];

        for (var i = 0; i < sel.length; i++) {

            var sourceRow = positions[i].row;

            var candidates = [];

            for (var j = 0; j < positions.length; j++) {

                if (assigned[j]) continue;

                // not same slot
                if (j == i) continue;

                // not same row
                if (positions[j].row == sourceRow) continue;

                candidates.push(j);
            }

            // fallback if Illustrator geometry is weird
            if (candidates.length === 0) {

                for (var j = 0; j < positions.length; j++) {

                    if (assigned[j]) continue;
                    if (j == i) continue;

                    candidates.push(j);
                }
            }

            var pick =
                candidates[Math.floor(Math.random() * candidates.length)];

            assigned[pick] = true;

            var b = sel[i].visibleBounds;

            var cx = (b[0] + b[2]) / 2;
            var cy = (b[1] + b[3]) / 2;

            sel[i].translate(
                positions[pick].x - cx,
                positions[pick].y - cy
            );
        }

        alert("Battlefield Shuffle Complete.");
    }
}