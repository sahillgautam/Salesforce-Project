import { LightningElement, api } from 'lwc';

export default class ContainerComponent extends LightningElement {

    @api productsFound = false;

    @api productList;

    get hasProducts(){
        return this.productsFound=="true"? true:false;    // we used boolean bcz value was not coming as boolean but as string so we used this condition to convert it into boolean
    }

    
}