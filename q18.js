function finally_block (update){
    try {
        let update = false;
        if(update){
            throw new Error("warning: update records!")
        }
        
    } catch (error) {
        console.log(error);
    } finally{
        console.log("records are updated!");
    }
}
finally_block();