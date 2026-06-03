abstract class DeliveryStaff{
    abstract getSalary(): void;
    abstract getRole(): void;

}
class DeliveryAgent extends DeliveryStaff{
    name:string;
    salary:number;
    constructor( name:string, salary:number){
        super();
    }
    getSalary(): void {
        console.log(this.name);
        console.log(this.salary)
    }
    getRole(): void {
        console.log("role:agent");
    }
}

class Manager extends DeliveryStaff{
    m_name : string;
    m_salary : number;

    constructor(m_name:string ,m_salary:number){
        super();
    }

    getSalary(): void {
        console.log(this.m_name);
        console.log(this.m_salary);
    }

    getRole(): void {
        console.log("role:manager");
    }
}

let a1 = new DeliveryAgent("tom",80000);
a1.getRole();
a1.getSalary();

let m1 = new Manager("harry", 50000);
m1.getRole();
m1.getSalary();