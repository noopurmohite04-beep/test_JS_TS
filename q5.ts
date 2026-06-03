interface Service{
    provideService():void;

}
class DeliveryAgent implements Service{
    name:string;
    roll:number;
    constructor(name:string, roll:number){
        this.name=name;
        this.roll=roll;
    }
    provideService(): void {
        console.log(this.name);
        console.log(this.roll);
    }
}

let s1 = new DeliveryAgent("Noopur", 101);
s1.provideService();