
const validators = {

    validateCountry(country) {

        const errors = [];

        if (!country.name || country.name.trim().length < 2) {
            errors.push("Ingresa un nombre válido.");
        }

        if (!country.code || !/^[A-Z]{2}$/.test(country.code)) {
            errors.push("El código debe contener dos letras mayúsculas.");
        }

        if (country.image) {

            try {
                const url = new URL(country.image);

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error("Protocolo inválido");
                }

            } catch {
                errors.push("Ingresa una URL de imagen válida.");
            }

        }

        return errors;

    }

};
