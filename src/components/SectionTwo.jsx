import React from "react";
import Card from "@/components/Card";
import { Link } from "react-router-dom";

export default function SectionTwo() {
  return (
    <>
      <section className="container mt-20 md:mt-40 mb-24 ">
        <h1 className="text-[26px] mb-7">Most Picked</h1>
        <div className="grid grid-cols-1  lg:grid-cols-3  lg:grid-rows-2 lg:h-[620px] gap-12">
          <div className=" lg:row-span-2 ">
            <Link to="/details">
              <Card
                image="/pic.png"
                title="Blue Origin Fams"
                location="Galle, Sri Lanka"
                price="$50"
              />
            </Link>
          </div>
          <div className="">
            <Card
              image="/pic (1).png"
              title="Ocean Land"
              location="Trincomalee, Sri Lanka"
              price="$22"
            />
          </div>
          <div className="">
            <Card
              image="/pic (2).png"
              title="Stark House"
              location="Dehiwala, Sri Lanka"
              price="$856"
            />
          </div>
          <div className="">
            <Card
              image="/pic (3).png"
              title="Vinna Vill"
              location="Beruwala, Sri Lanka"
              price="$62"
            />
          </div>
          <div className="">
            <Card
              image="/pic (4).png"
              title="Bobox"
              location="Kandy, Sri Lanka"
              price="$72"
            />
          </div>
        </div>
      </section>
    </>
  );
}
