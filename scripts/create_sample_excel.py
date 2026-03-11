import openpyxl

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Urunler"
ws.append(["Marka", "OEM", "Mann", "Mahle", "Bosch", "UFI"])
products = [
    ["Mann-Filter", "06J115403Q", "HU719/7x", "OX388D", "P7157", "25.037.00"],
    ["Mann-Filter", "11427807177", "HU721/5x", "OX404D", "P7089", "25.046.00"],
    ["Mann-Filter", "03L115562", "HU719/7x", "OX388D", "P7157", "25.037.00"],
    ["Mann-Filter", "1K0129620D", "C14130", "LX1566", "S0192", ""],
    ["Mann-Filter", "2S6J9601BA", "WK939/2", "KL569", "", ""],
    ["Mann-Filter", "2C469601AB", "WK8019", "KL440/27", "", "24.416.00"],
    ["Mann-Filter", "1K1819653B", "CUK2939", "LAK181", "", ""],
    ["Mann-Filter", "6Q0820367B", "CU2882", "LA181", "", ""],
    ["Mann-Filter", "1F0129620", "C35154", "LX2046", "", ""],
    ["Mann-Filter", "04L115466", "HU6004x", "OX779D", "", "25.086.00"],
    ["Bosch", "55594651", "", "", "F026400497", ""],
    ["Bosch", "93181500", "", "", "F026407094", ""],
    ["Mahle", "0818508", "", "OX371D", "", ""],
    ["Mahle", "55206816", "", "OC570", "", ""],
    ["BMW", "13717524412", "C30195", "LX1250", "S0165", ""],
    ["Mercedes", "A2710940204", "C14114", "LX1687", "", ""],
    ["Ford", "AB399601AC", "PU9001x", "KL856", "", ""],
    ["Toyota", "0415237010", "W610/9", "", "P3314", "23.299.00"],
    ["Volkswagen", "2E0127159", "WK950/21", "KC241D", "", ""],
    ["Fiat", "1368128080", "", "LA411", "", ""],
    ["Renault", "7700109901", "W79/2", "", "P3318", ""],
    ["Hyundai", "281131R100", "C26013", "", "", ""],
    ["Volvo", "31370161", "CUK20006", "", "", ""],
    ["Opel", "55565960", "", "OC1051", "", ""],
    ["Peugeot", "1444VJ", "WK9015x", "KL581", "", ""],
]
for p in products:
    ws.append(p)
wb.save("sample_products.xlsx")
print(f"Created sample_products.xlsx with {len(products)} products")
