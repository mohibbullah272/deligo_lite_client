

const Heading = ({title,description}:{
    title:string,
    description:string
}) => {
  
    return (
        <div className="my-5 space-y-3">
            <h3 className="text-4xl text-center">~~
                <span className="text-gray-900">{title.split(" ")[0]}</span>{"  "}
                <span className="text-primary italic">{title.split(" ")[1]}</span>
                    ~~
                </h3>
                <p className="text-gray-700 text-center w-1/2 mx-auto">{description}</p>
        </div>
    );
};

export default Heading;