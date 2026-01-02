"use client";

import Image from "next/image";
import {
  FiArrowRight,
  FiDownload,
  FiPlus,
  FiMinus,
  FiTwitter,
  FiFacebook,
  FiInstagram,
} from "react-icons/fi";
import featuresData from "./data/feature";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import FaqsData from "./data/faq";

export default function Home() {
  return (
    <main>
      <header className="bg-dark fixed inset-0 z-10 container mx-auto flex h-20 items-center justify-between">
        <div className="text-[28px] font-semibold">SellSpot</div>
        <nav>
          <ul className="flex items-center justify-center gap-16">
            <li>Home</li>
            <li>Features</li>
            <li>FAQ</li>
          </ul>
        </nav>
        <button className="btn">
          Start Now <FiArrowRight size={20} />
        </button>
      </header>

      <section className="container mx-auto grid h-screen place-content-center pt-20">
        <div className="flex max-w-2xl flex-col items-center justify-center gap-10 text-center">
          <h1 className="text-[60px] leading-tight font-bold">
            <span className="text-primary">Revolutionize </span>
            Your Shopping Experience
          </h1>
          <p>
            Welcome to SellSpot, where buying and selling meet seamless
            convenience on your fingertips. Explore a world of endless
            possibilities today!
          </p>
          <button className="btn">
            Start Free Now <FiArrowRight size={20} />
          </button>
        </div>
      </section>

      <section className="container mx-auto pb-20">
        <div className="relative mx-auto mb-20 h-88.75 w-182.5">
          <Image src="/smartphone.png" alt="Smartphone" fill />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="fonnt-medium mb-5 text-[36px]">
            Discover, Connect, Transact
          </h2>
          <p className="mb-10">
            <span className="font-semibold">SellSpot</span> is more than just an
            app; it&lsquo;s your gateway to a vibrant marketplace community
            where buyers and sellers converge, creating a dynamic ecosystem of
            exchange.
          </p>
          <button className="btn mx-auto">
            Download Now <FiDownload size={20} />
          </button>
        </div>
      </section>

      <section className="container mx-auto my-20 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="mb-6.5 text-[36px] font-bold">Why SellSpot?</h2>
          <p>
            Choose SellSpot for a seamless, enjoyable, and rewarding marketplace
            experience unlike any other.
          </p>
        </div>
        <div className="mt-17.5 grid grid-cols-3 gap-12.25">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="to-dark border-gray rounded-xl border bg-linear-to-b from-[#242333] p-6.25 text-left"
            >
              <div className="bg-gray mb-4.5 w-fit rounded-md p-2.5">
                {feature.icon}
              </div>
              <h3 className="mb-4.5 text-[18px] font-semibold">
                {feature.title}
              </h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto my-20 text-center">
        <div className="mx-auto mb-17.5 max-w-xl">
          <h2 className="mb-6.5 text-[36px] font-bold">
            Frequently Asked Questions
          </h2>
          <p>
            Do you need some help with something or do you have questions on
            some features?
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6">
          {FaqsData.map((faq) => (
            <Disclosure key={faq.id}>
              {({ open }) => (
                <div
                  className={`border-primary rounded-lg ${open ? "border" : ""}`}
                >
                  <DisclosureButton
                    className={`bg-dark border-primary flex w-full justify-between rounded-lg ${open ? "" : "border pb-5.5"} px-8 pt-5.5 text-left font-bold focus:outline-none focus-visible:ring focus-visible:ring-purple-500/75`}
                  >
                    <span>{faq.question}</span>
                    {open ? <FiMinus size={20} /> : <FiPlus size={20} />}
                  </DisclosureButton>
                  <DisclosurePanel className="px-8 pt-4 pb-5.5 text-left">
                    {faq.answer}
                  </DisclosurePanel>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
      </section>
      <footer className="container mx-auto py-20">
        <hr />
        <div className="flex justify-between py-5.5">
          <div>
            <p>© {new Date().getFullYear()} SellSpot. All rights reserved.</p>
          </div>
          <div className="flex items-center justify-center gap-5 text-xl">
            <FiTwitter size={20} />
            <FiFacebook size={20} />
            <FiInstagram size={20} />
          </div>
        </div>
      </footer>
    </main>
  );
}
