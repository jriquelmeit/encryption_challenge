import {describe, expect, it} from "@jest/globals";

import { DesCipher} from "./index"

describe("Cipher", () => {
    it("Test 1", () => {

        const response = DesCipher("Lspe Qyrhs!!", "Hola");
        expect(response).toBe("Hola Mundo!!");
    });

    it("Test 2", () => {

        const response = DesCipher("Gn owpfq fg nc etkrvqitchíc", "mundo");
        expect(response).toBe("El mundo de la criptografía");
    });
    it("Test 3", () => {

        const response = DesCipher("Lspe Qyrhs!!", "Mundo!!");
        expect(response).toBe("Hola Mundo!!");
    });
})
