function Projects({projects}){
    return(
        <section>
            <h2>Projects</h2>
            <div className="grid">
                {projects.map((projects,index)=>(
                    <span key={index}>{projects}</span>
                ))}
            </div>
        </section>
    );
}
export default Projects;