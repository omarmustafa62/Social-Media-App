import { ThreeCircles } from "react-loader-spinner";

export default function Loader() {
  return (
    <>
      <div className="h-screen w-full flex justify-center items-center">
        <ThreeCircles
          visible={true}
          height="80"
          width="80"
          color="oklch(62.3% 0.214 259.815)"
          ariaLabel="three-circles-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    </>
  );
}
