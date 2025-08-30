import {createCipher} from "./cipher/index";


const holaMundo = (): string => {
    return createCipher("Hola Mundo!!", 4);
}

console.log(holaMundo());
