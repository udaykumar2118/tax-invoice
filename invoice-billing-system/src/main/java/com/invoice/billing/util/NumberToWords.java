package com.invoice.billing.util;

public class NumberToWords {

    private static final String[] units = {
            "", "One", "Two", "Three", "Four", "Five",
            "Six", "Seven", "Eight", "Nine", "Ten",
            "Eleven", "Twelve", "Thirteen", "Fourteen",
            "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    };

    private static final String[] tens = {
            "", "", "Twenty", "Thirty", "Forty",
            "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    };

    public static String convert(long number) {
        if (number == 0) {
            return "Zero";
        }
        return convertPart(number).trim();
    }

    private static String convertPart(long number) {
        if (number < 20)
            return units[(int) number];
        if (number < 100)
            return tens[(int) number / 10] + " " + units[(int) number % 10];
        if (number < 1000)
            return units[(int) number / 100] + " Hundred " + convertPart(number % 100);
        if (number < 100000)
            return convertPart(number / 1000) + " Thousand " + convertPart(number % 1000);
        if (number < 10000000)
            return convertPart(number / 100000) + " Lakh " + convertPart(number % 100000);

        return convertPart(number / 10000000) + " Crore " + convertPart(number % 10000000);
    }
}
