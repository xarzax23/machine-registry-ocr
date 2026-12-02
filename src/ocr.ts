import Tesseract from 'tesseract.js';

export const recognizeImage = async (imagePath: string): Promise<string> => {
    try {
        const { data: { text } } = await Tesseract.recognize(imagePath, 'eng', {
            logger: () => {}
        });
        return text;
    } catch (error) {
        console.error('OCR Error:', error);
        throw error;
    }
};

export const parseMachineData = (text: string) => {
    const data: Partial<Record<'serial_number' | 'model' | 'manufacturer_year' | 'electrical_consumption', string>> = {};

    // Simple heuristics/Regex to find common fields
    // Adjust these based on real plate examples
    const serialRegex = /(?:SN|S\/N|Serial No|Serial|Numero de Serie)[:\s]+([A-Za-z0-9-]+)/i;
    const modelRegex = /(?:Model|Mod|Type|Tipo)[:\s]+([A-Za-z0-9-]+)/i;
    const manuDateRegex = /(?:Date|Year|Año|Fabricacion)[:\s]+([0-9]{4})/i;
    const wattsRegex = /([0-9.]+)\s*(?:kW|W)/i;
    const voltsRegex = /([0-9.]+)\s*(?:V|Volts)/i;

    const serialMatch = text.match(serialRegex);
    if (serialMatch) data.serial_number = serialMatch[1];

    const modelMatch = text.match(modelRegex);
    if (modelMatch) data.model = modelMatch[1];

    const dateMatch = text.match(manuDateRegex);
    if (dateMatch) data.manufacturer_year = dateMatch[1]; // We don't have this column yet but useful

    const wattsMatch = text.match(wattsRegex);
    if (wattsMatch) data.electrical_consumption = wattsMatch[0]; // capture full string e.g. 500W

    const voltsMatch = text.match(voltsRegex);
    if (voltsMatch) {
        if (data.electrical_consumption) {
            data.electrical_consumption += `, ${voltsMatch[0]}`;
        } else {
            data.electrical_consumption = voltsMatch[0];
        }
    }

    return data;
};
