function Skills({skills}){
    return(
        <section>
            <h2>Skills</h2>
              <div className="grid"> 
                 {skills.map((skills,index)=>(
                    <span key={index}>{skills}</span>
                 ))}
              </div>
                    
                
        </section>
    );
}
export default Skills;