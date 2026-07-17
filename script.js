function calculateACP(){

    let width = parseFloat(document.getElementById("width").value) || 0;

    let height = parseFloat(document.getElementById("height").value) || 0;

    let sheetPrice = parseFloat(document.getElementById("sheetPrice").value) || 0;

    let sheetSize = parseFloat(document.getElementById("sheetSize").value) || 32;

    let labour = parseFloat(document.getElementById("labour").value) || 0;

    let transport = parseFloat(document.getElementById("transport").value) || 0;

    let profit = parseFloat(document.getElementById("profit").value) || 0;

    let area = width * height;

    let materialCost = (area / sheetSize) * sheetPrice;

    let totalCost = materialCost + labour + transport;

    let sellingPrice = totalCost + (totalCost * profit / 100);
      document.getElementById("area").innerHTML =
        area.toFixed(2);

    document.getElementById("materialCost").innerHTML =
        materialCost.toFixed(2);

    document.getElementById("totalCost").innerHTML =
        totalCost.toFixed(2);

    document.getElementById("sellingPrice").innerHTML =
        sellingPrice.toFixed(2);

}
