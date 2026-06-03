class SupportExecutive{

    constructor(name,emp_id,dept,experience){
        this.name=name;
        this.emp_id=emp_id;
        this.dept=dept;
        this.experience=experience;
    }

    displayinfo(){
        console.log(this.name);
        console.log(this.emp_id);
        console.log(this.dept);
        console.log(this.experience);
    }
}
let exe = new SupportExecutive("harry", 10, "CS", "3 years");
exe.displayinfo();
