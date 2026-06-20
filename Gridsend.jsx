#target illustrator

var DATA_FILE = File(Folder.myDocuments + "/GridCollectorData.txt");

main();

function main()
{
    var choice = prompt("1=Init  2=Send  3=Reset", "2");
    if (!choice) return;

    if (choice == "1") initializeGrid();
    if (choice == "2") sendToGrid();
    if (choice == "3") resetGrid();
}

function initializeGrid()
{
    if (app.selection.length < 1)
    {
        alert("Select all box groups first.");
        return;
    }

    var seats = [];

    for (var i = 0; i < app.selection.length; i++)
    {
        var obj = app.selection[i];

        var b = obj.visibleBounds;

        var cx = (b[0] + b[2]) / 2;
        var cy = (b[1] + b[3]) / 2;

        seats.push({
            x: cx,
            y: cy,
            layer: obj.layer.name
        });
    }

    // Sort by Y first (top to bottom)
    seats.sort(function(a, b)
    {
        return b.y - a.y;
    });

    // Build rows
    var rows = [];
    var cols = 5; // your worksheet

    for (var r = 0; r < seats.length; r += cols)
    {
        var row = seats.slice(r, r + cols);

        row.sort(function(a, b)
        {
            return a.x - b.x;
        });

        rows.push(row);
    }

    // Flatten back
    var finalSeats = [];

    for (var rr = 0; rr < rows.length; rr++)
    {
        for (var cc = 0; cc < rows[rr].length; cc++)
        {
            finalSeats.push(rows[rr][cc]);
        }
    }

    var txt = "0\n";

    for (var s = 0; s < finalSeats.length; s++)
    {
        txt += finalSeats[s].x + "," +
               finalSeats[s].y + "," +
               finalSeats[s].layer + "\n";
    }

    DATA_FILE.open("w");
    DATA_FILE.write(txt);
    DATA_FILE.close();

    alert(finalSeats.length + " seats initialized.");
}

function sendToGrid()
{
    if (!DATA_FILE.exists)
    {
        alert("Initialize Grid first.");
        return;
    }

    if (app.selection.length != 1)
    {
        alert("Select one group/object.");
        return;
    }

    DATA_FILE.open("r");
    var lines = DATA_FILE.read().split("\n");
    DATA_FILE.close();

    var currentIndex = parseInt(lines[0], 10);

    var totalSeats = lines.length - 1;

    if (currentIndex >= totalSeats - 1)
    {
        alert("No empty seats left.");
        return;
    }

    var seatData = lines[currentIndex + 1].split(",");

    var seatX = parseFloat(seatData[0]);
    var seatY = parseFloat(seatData[1]);
    var layerName = seatData[2];

    var doc = app.activeDocument;

    var source = app.selection[0];
    var copy = source.duplicate();

    try
    {
        copy.move(
            doc.layers.getByName(layerName),
            ElementPlacement.PLACEATEND
        );
    }
    catch (e)
    {
    }

    var b = copy.visibleBounds;

    var cx = (b[0] + b[2]) / 2;
    var cy = (b[1] + b[3]) / 2;

    copy.translate(
        seatX - cx,
        seatY - cy
    );

    currentIndex++;

    lines[0] = String(currentIndex);

    DATA_FILE.open("w");
    DATA_FILE.write(lines.join("\n"));
    DATA_FILE.close();

    alert("Placed in slot " + currentIndex);
}

function resetGrid()
{
    if (!DATA_FILE.exists)
    {
        alert("No grid found.");
        return;
    }

    DATA_FILE.open("r");
    var lines = DATA_FILE.read().split("\n");
    DATA_FILE.close();

    lines[0] = "0";

    DATA_FILE.open("w");
    DATA_FILE.write(lines.join("\n"));
    DATA_FILE.close();

    alert("Grid reset.");
}