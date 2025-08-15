document.getElementById("patientFile").addEventListener("change", function () {
    readFile(this, "patients");
});
document.getElementById("medicineFile").addEventListener("change", function () {
    readFile(this, "medicines");
});

function readFile(input, textareaId) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        document.getElementById(textareaId).value = e.target.result.trim();
        matchCodes(); // auto-match after loading
    };
    reader.readAsText(file);
}

function longestCommonPrefix(a, b) {
    let i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) {
        i++;
    }
    return a.substring(0, i);
}

let outputText = ""; // Used for .txt download

function matchCodes() {
    const patientCodes = document.getElementById("patients").value.trim().split(/\r?\n/);
    const medicineCodes = document.getElementById("medicines").value.trim().split(/\r?\n/);
    const outputHTML = [];
    const outputLines = [];

    for (const patient of patientCodes) {
        const p = patient.trim();
        if (!p) continue;

        let bestMatch = "";
        let longestPrefix = "";

        for (const medicine of medicineCodes) {
            const m = medicine.trim();
            if (!m) continue;

            const prefix = longestCommonPrefix(p, m);

            if (prefix.length > longestPrefix.length) {
                longestPrefix = prefix;
                bestMatch = m;
            }
        }

        if (bestMatch !== "") {
            const percent = ((longestPrefix.length / p.length) * 100).toFixed(2);

            const highlightedPatient =
                `<span style="color: green; font-weight: bold;">${longestPrefix}</span>` +
                p.slice(longestPrefix.length);

            const highlightedMedicine =
                `<span style="color: green; font-weight: bold;">${longestPrefix}</span>` +
                bestMatch.slice(longestPrefix.length);

            const htmlLine = `For "${highlightedPatient}" → Recommended: "${highlightedMedicine}" (Match: "${longestPrefix}", ${percent}%)`;
            const textLine = `For "${p}" → Recommended: "${bestMatch}" (Match: "${longestPrefix}", ${percent}%)`;

            outputHTML.push(htmlLine);
            outputLines.push(textLine);
        } else {
            const htmlLine = `For "${p}" → No match found.`;
            const textLine = `For "${p}" → No match found.`;

            outputHTML.push(htmlLine);
            outputLines.push(textLine);
        }
    }

    outputText = outputLines.join("\n");
    document.getElementById("output").innerHTML = outputHTML.join("<br>");
}

// Trigger match on typing
document.getElementById("patients").addEventListener("input", matchCodes);
document.getElementById("medicines").addEventListener("input", matchCodes);

// Download results as .txt
document.getElementById("downloadBtn").addEventListener("click", function () {
    if (!outputText) {
        alert("No results to download. Please load and match data first.");
        return;
    }

    const blob = new Blob([outputText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "matched_results.txt";
    link.click();
});
