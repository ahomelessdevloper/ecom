import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-lime-200">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/spaceship-logo.svg"
                width={36}
                height={36}
                className="me-3 h-9 w-9"
                alt="SpaceShip logo"
              />
              <span className="self-center whitespace-nowrap text-2xl font-semibold text-heading">
                SpaceShip
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6">
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-heading">
                Pages
              </h2>
              <ul className="font-medium text-body">
                <li className="mb-4">
                  <Link href="/about-us" className="hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:underline">
                    Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-heading">
                Follow us
              </h2>
              <ul className="font-medium text-body">
                <li className="mb-4">
                  <a
                    href="https://github.com/ahomelessdevloper"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/ajey_eth"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    X.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-heading">
                Shop
              </h2>
              <ul className="font-medium text-body">
                <li className="mb-4">
                  <Link href="/product" className="hover:underline">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-6 border-default sm:mx-auto lg:my-8" />

        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-body sm:text-center">
            © 2026{" "}
            <Link href="/" className="hover:underline">
              SpaceShip
            </Link>
            . All Rights Reserved.
          </span>

          <div className="mt-4 flex gap-5 sm:mt-0 sm:justify-center">
            <a
              href="https://x.com/ajey_eth"
              target="_blank"
              rel="noreferrer"
              className="text-body hover:text-heading"
            >
              <FaXTwitter className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">X profile</span>
            </a>
            <a
              href="https://github.com/ahomelessdevloper"
              target="_blank"
              rel="noreferrer"
              className="text-body hover:text-heading"
            >
              <FaGithub className="h-5 w-5" aria-hidden="true" />
              <span className="sr-only">GitHub account</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
