export class Machine{
    //Las propiedades del objeto a recibir deben tener el mismo nombre que los parametros del constructor
    constructor({id = '', name = '', is_active = false, image_url = ''}){
        this.id=id;
        this.name=name;
        this.is_active=is_active;
        this.image_url= '';
    }
}