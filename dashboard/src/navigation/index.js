import { allNev } from './allNav';

export const getNav = (role) => {
    const finalNaves = []

    for (let i = 0 ; i < allNev.length ; i++) {
        if(role === allNev[i].role) {
            finalNaves.push(allNev[i])
        } 
    }

    return finalNaves
}