import NotFound from "../assets/App-Error.png";

const NotFoundPage = () => {
  return (
    <div className=" flex flex-col items-center">
      <img src={NotFound} alt="App Not Found" className="w-64 mb-3" />
      <h1 className="text-5xl font-semibold text-center">Apps Not Found</h1>
    </div>
  );
};

export default NotFoundPage;
