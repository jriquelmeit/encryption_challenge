import {alphabet} from './utils'


export const DesCipher = (descipher: string,  world: string): string => {
    let result = '';

    let indexGlobal = -1;
    const arrayDescipher: string[] = descipher.split(' ');


    for(const myWorld of arrayDescipher){
        if(myWorld.length === world.length){
            let indexTmp = -1
            for(let i = 0; i < world.length; i++) {
                const myWorldIndex = alphabet.indexOf(myWorld[i])
                const worldIndex = alphabet.indexOf(world[i])
                if (myWorldIndex !== -1 && worldIndex !== -1) {
                    const shiftedIndex = (myWorldIndex - worldIndex + alphabet.length) % alphabet.length;
                    if(indexTmp === -1){
                        indexTmp = shiftedIndex
                    }else{
                        if(indexTmp !== shiftedIndex){
                            indexTmp = -1
                            break;
                        }
                    }
                }
                if (indexTmp !== -1){
                    indexGlobal = indexTmp
                    break;
                }

            }
        }

        if(indexGlobal !== -1){
            break
        }
    }

    if(indexGlobal === -1){
        return "No se encontro la palabra"
    }

    for (let i = 0; i < descipher.length; i++) {
        const char = descipher[i];
        const index = alphabet.indexOf(char);
       if (index === -1) {
            result += char; // Non-alphabetic characters are added unchanged
        } else {
            const shiftedIndex = (index - indexGlobal + alphabet.length) % alphabet.length;
            result += alphabet[shiftedIndex];
        }
    }

    return result;
}
export const createCipher = (cipher: string, shift: number): string => {

    let result = '';

    for (let i = 0; i < cipher.length; i++) {
        const char = cipher[i];
        const index = alphabet.indexOf(char);

        if (index === -1) {
            result += char; // Non-alphabetic characters are added unchanged
        } else {
            const shiftedIndex = (index + shift) % alphabet.length;
            result += alphabet[shiftedIndex];
        }
    }

    return result;
}

