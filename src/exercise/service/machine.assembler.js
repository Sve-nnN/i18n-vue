import {Machine } from "../model/machine.entity.js"

export class MachineAssembler{

    //Extraemos toda la data
    static toEntityFromResponse(response){
        console.log(response);
        const machineResponse=response.data;
        return machineResponse["machines"].map((machine)=>{
            //Convertimos cada uno de los objetos a un objeto individual
            return this.toEntityFromResource(machine)
        })
    }
    static toEntityFromResource(response){
        let machine = new Machine(response);
        return machine;
    }
}