import java.io.*;
import java.util.*;

public class MedicalCodePrefixMatcher {

    public static void main(String[] args) {
    List<String> patientList = new ArrayList<>();
    List<String> medicineList = new ArrayList<>();

    // Read input from file
    try (BufferedReader reader = new BufferedReader(new FileReader("input.txt"))) {
        String line;
        boolean readingPatients = false;
        boolean readingMedicines = false;

        while ((line = reader.readLine()) != null) {
            line = line.trim();
            if (line.equalsIgnoreCase("PATIENTS")) {
                readingPatients = true;
                readingMedicines = false;
            } else if (line.equalsIgnoreCase("MEDICINES")) {
                readingPatients = false;
                readingMedicines = true;
            } else if (!line.isEmpty()) {
                if (readingPatients) patientList.add(line);
                else if (readingMedicines) medicineList.add(line);
            }
        }
    } catch (IOException e) {
        System.out.println("Error reading input file: " + e.getMessage());
        return;
    }

    if (patientList.isEmpty() || medicineList.isEmpty()) {
        System.out.println("Missing patient or medicine data.");
        return;
    }

    // Write output to file
    try (BufferedWriter writer = new BufferedWriter(new FileWriter("output.txt"))) {
        System.out.println("\n=== Matching Results ===\n");
        writer.write("=== Matching Results ===\n\n");

        for (String patient : patientList) {
            String bestMatch = "";
            int bestMatchLength = 0;

            for (String medicine : medicineList) {
                int matchLength = commonPrefixLength(patient, medicine);

                if (matchLength > bestMatchLength) {
                    bestMatchLength = matchLength;
                    bestMatch = medicine;
                }
            }

            double matchPercent = (double) bestMatchLength / patient.length() * 100;

            // Print to console
            System.out.println("For Patient: " + patient);
            if (!bestMatch.isEmpty()) {
                System.out.println("→ Recommended: " + bestMatch + " (Match: " + patient.substring(0, bestMatchLength) + ")");
                System.out.printf("→ Match Percentage: %.2f%%\n\n", matchPercent);
            } else {
                System.out.println("→ No match found.\n");
            }

            // Write to output.txt
            writer.write("For Patient: " + patient + "\n");
            if (!bestMatch.isEmpty()) {
                writer.write("→ Recommended: " + bestMatch + " (Match: " + patient.substring(0, bestMatchLength) + ")\n");
                writer.write(String.format("→ Match Percentage: %.2f%%\n\n", matchPercent));
            } else {
                writer.write("→ No match found.\n\n");
            }
        }

        System.out.println("Results saved to output.txt ✅");

    } catch (IOException e) {
        System.out.println("Error writing output file: " + e.getMessage());
    }
}


    private static int commonPrefixLength(String a, String b) {
        int len = Math.min(a.length(), b.length());
        int i = 0;
        while (i < len && a.charAt(i) == b.charAt(i)) {
            i++;
        }
        return i;
    }
}
