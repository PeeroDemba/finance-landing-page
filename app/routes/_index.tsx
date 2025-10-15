import { Link } from "react-router";
import type { Route } from "./+types/_index";
import { FaMoon } from "react-icons/fa";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Finance Landing Page" },
    { name: "description", content: "Finance Landing Page" },
  ];
}

export default function Home() {
  return (
    <div className="bg-[#1D1D1D] rounded-[20px] flex flex-col gap-[60px] max-w-[1440px] lg:max-h-[900px] shadow-lg pt-12 w-full h-full">
      <div className="flex  lg:hidden gap-4 flex-col items-center justify-between px-8 md:px-16 lg:px-24">
        <div className="flex justify-between items-center w-full">
          <img src="/images/logo.svg" alt="" />
          <div className="flex gap-6 items-center">
            <button type="button">
              <FaMoon color="#27AE60" />
            </button>
            <img src="/images/align-text-left.svg" alt="" />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link to="#">
            <img src="/images/twitter.svg" alt="" />
          </Link>
          <Link to="#">
            <img src="/images/facebook.svg" alt="" />
          </Link>
          <Link to="#">
            <img src="/images/medium.svg" alt="" />
          </Link>
        </div>
      </div>
      <div className="hidden lg:flex items-center justify-between px-8 md:px-16 lg:px-24">
        <div className="flex items-center gap-6">
          <Link to="#">
            <img src="/images/twitter.svg" alt="" />
          </Link>
          <Link to="#">
            <img src="/images/facebook.svg" alt="" />
          </Link>
          <Link to="#">
            <img src="/images/medium.svg" alt="" />
          </Link>
        </div>
        <img src="/images/logo.svg" alt="" />
        <div className="flex gap-6 items-center">
          <button type="button">
            <FaMoon color="#27AE60" />
          </button>
          <img src="/images/align-text-left.svg" alt="" />
        </div>
      </div>
      <div className="pb-12 px-8 md:px-16 lg:px-24 bg-no-repeat bg-[url('/images/bg-left.png')] bg-[position:bottom_left]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <div className="flex flex-col items-center lg:items-start gap-8 lg:mt-16">
            <h1 className="text-[48px] text-center lg:text-left font-bold text-[#D2D2D2]">
              Mutual Investment
            </h1>
            <p className="text-[24px] text-[#A9A9A9] text-center lg:text-left">
              At Finance we care about your future. We help you invest the way
              you want. So you can relax, have fun and let your fund grow.
            </p>
            <div className="w-max flex flex-col gap-4 items-center">
              <button
                type="button"
                className="font-semibold text-white text-[24px] bg-[#27AE60] w-[241px] h-[58px] rounded-[55px]"
              >
                Learn more
              </button>
              <p className="w-[70px] h-[2px] bg-[#27AE60]"></p>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <img src="/images/Revenue-bro.png" alt="" />
          </div>
        </div>
        <div className="flex justify-center items-center">
          <img src="/images/arrow-down-circle.svg" alt="" />
        </div>
      </div>
    </div>
  );
}
