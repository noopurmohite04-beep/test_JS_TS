class Restaurant{
    name ;
    location ;
    rating ;

    constructor(name,location,rating){
        this.name=name;
        this.location = location;
        this.rating = rating;
    }
    display_info(){
        console.log(this.name);
        console.log(this.location);
        console.log(this.rating);
    }
}

let ob = new Restaurant("oberoi","malad","A");
ob.display_info();