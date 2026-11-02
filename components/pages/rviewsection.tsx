"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import googles from "@/public/reviwes/google.webp";
import clutch from "@/public/reviwes/clutch.webp";
import trust from "@/public/reviwes/truspilot.webp";

type Platform = "google" | "clutch" | "trustpilot";

/* =========================================================
   REVIEW IMAGES
========================================================= */

const reviewImages: Record<Platform, StaticImageData> = {
  google: googles,
  clutch: clutch,
  trustpilot: trust,
};

const platforms: Platform[] = [
  "google",
  "clutch",
  "trustpilot",
];

/* =========================================================
   PLATFORM ICON
========================================================= */

function PlatformIcon({
  platform,
}: {
  platform: Platform;
}) {
  if (platform === "clutch") {
    return (
      <span className="clutch-icon" title="Clutch">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="11" fill="#17313B" />
          {/* Stylized Clutch "C" with orange dot */}
          <path
            d="M15.5 8.5C14.5 7.5 13.2 7 11.8 7C8.8 7 6.5 9.2 6.5 12.2C6.5 15.2 8.8 17.5 11.8 17.5C13.5 17.5 14.8 16.8 15.7 15.6"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="16.2" cy="8.2" r="1.3" fill="#FF5238" />
        </svg>
      </span>
    );
  }

  if (platform === "trustpilot") {
    return (
      <span className="trustpilot-icon" title="Trustpilot">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="12" r="11" fill="#00B67A" />
          <path
            d="M12 5.5L13.8 10.8H19.5L14.8 14.1L16.6 19.4L12 16.1L7.4 19.4L9.2 14.1L4.5 10.8H10.2L12 5.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M14.8 14.1L19.5 10.8H13.8L12 5.5V16.1L14.8 14.1Z"
            fill="#005128"
            opacity="0.25"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="google-icon" title="Google Reviews">
      <svg viewBox="0 0 24 24" className="w-5 h-5">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          fill="#EA4335"
        />
      </svg>
    </span>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function ClientReviews() {
  const [platform, setPlatform] =
    useState<Platform>("google");

  const currentIndex =
    platforms.indexOf(platform);

  /* =======================================================
     PREVIOUS
  ======================================================= */

  const goPrevious = () => {
    const previousIndex =
      (currentIndex - 1 + platforms.length) %
      platforms.length;

    setPlatform(platforms[previousIndex]);
  };

  /* =======================================================
     NEXT
  ======================================================= */

  const goNext = () => {
    const nextIndex =
      (currentIndex + 1) % platforms.length;

    setPlatform(platforms[nextIndex]);
  };

  return (
    <section className="client-reviews">
      <div className="reviews-container">

        {/* =================================================
            HEADING
        ================================================= */}

        <div className="reviews-heading">
          <h2 id="client-reviews">
            What Clients Say About Our{" "}
            <span>
              Digital Marketing Company
            </span>
          </h2>

          <p>
            See what clients share on Clutch,
            Google Reviews, and other trusted
            platforms about their experience with
            our digital marketing services.
          </p>
        </div>

        {/* =================================================
            REVIEW AREA
        ================================================= */}

        <div className="review-area">

          {/* LEFT ARROW */}

          <button
            type="button"
            className="review-arrow review-arrow-left"
            onClick={goPrevious}
            aria-label="Previous reviews"
          >
            <ChevronLeft
              size={20}
              strokeWidth={2}
            />
          </button>

          {/* =================================================
              REVIEW IMAGE
          ================================================= */}

          <div className="review-card">

            {/* <Image
              key={platform}
              src={reviewImages[platform]}
              alt={`${platform} client reviews`}
              fill
              priority={platform === "google"}
              sizes="
                (min-width: 1536px) 680px,
                (min-width: 1280px) 620px,
                (min-width: 1024px) 570px,
                (min-width: 768px) 520px,
                (min-width: 640px) 500px,
                calc(100vw - 58px)
              "
              className="review-image"
            /> */}

            <img
              key={platform}
              src={reviewImages[platform]?.src || (reviewImages[platform] as unknown as string)}
              alt={`${platform} client reviews`}
              width={reviewImages[platform]?.width || 680}
              height={reviewImages[platform]?.height || 420}
              className="review-image"
              loading="lazy"
              decoding="async"
            />

          </div>

          {/* RIGHT ARROW */}

          <button
            type="button"
            className="review-arrow review-arrow-right"
            onClick={goNext}
            aria-label="Next reviews"
          >
            <ChevronRight
              size={20}
              strokeWidth={2}
            />
          </button>

        </div>

        {/* =================================================
            PLATFORM SWITCHER
        ================================================= */}

        <div className="platform-buttons">

          {platforms.map((item) => (
            <button
              key={item}
              type="button"
              className={`platform-button ${
                platform === item
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setPlatform(item)
              }
              aria-label={`${item} reviews`}
              aria-pressed={platform === item}
            >
              <PlatformIcon
                platform={item}
              />
            </button>
          ))}

        </div>

      </div>

      <style jsx>{`

        /* =====================================================
           BASE
        ===================================================== */

        .client-reviews {
          width: 100%;
          min-height: 50vh;

          background: #f3f6f6;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;

          padding: 36px 24px;

          box-sizing: border-box;

          overflow: hidden;
        }


        /* =====================================================
           CONTAINER
        ===================================================== */

        .reviews-container {
          width: 100%;
          max-width: 1420px;

          margin: 0 auto;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }


        /* =====================================================
           HEADING
        ===================================================== */

        .reviews-heading {
          width: 100%;

          text-align: center;

          margin-bottom: 32px;
        }


        .reviews-heading h2 {
          width: 100%;

          max-width: 900px;

          margin: 0 auto;

          color: #10213a;

          font-size: 42px;

          line-height: 1.08;

          font-weight: 750;

          letter-spacing: -1.4px;
        }


        .reviews-heading h2 span {
          color: #f4512a;
        }


        .reviews-heading p {
          width: 100%;

          max-width: 600px;

          margin: 12px auto 0;

          color: #64748b;

          font-size: 13px;

          line-height: 1.55;

          font-weight: 400;
        }


        /* =====================================================
           REVIEW AREA
        ===================================================== */

        .review-area {
          position: relative;

          width: 100%;

          display: flex;

          align-items: center;

          justify-content: center;

          padding: 0 20px;

          box-sizing: border-box;
        }


        /* =====================================================
           REVIEW CARD

           BIGGER IMAGE
        ===================================================== */

        .review-card {
          position: relative;

          width: 620px;

          max-width: 100%;

          background: #ffffff;

          border-radius: 20px;

          overflow: hidden;

          flex-shrink: 0;

          display: flex;

          align-items: center;

          justify-content: center;

          box-shadow:
            0 20px 50px
            rgba(
              15,
              23,
              42,
              0.08
            ),
            0 1px 3px
            rgba(0,0,0,0.05);
        }


        /* =====================================================
           IMAGE
        ===================================================== */

        .review-image {
          display: block;

          width: 100%;

          height: auto;

          max-height: 85vh;

          object-fit: contain;

          object-position: center;

          padding: 0;

          transition:
            opacity 0.25s ease;
        }


        /* =====================================================
           ARROWS
        ===================================================== */

        .review-arrow {
          position: absolute;

          top: 50%;

          width: 36px;

          height: 36px;

          padding: 0;

          border: none;

          border-radius: 50%;

          background: #ffffff;

          color: #26364d;

          display: flex;

          align-items: center;

          justify-content: center;

          cursor: pointer;

          z-index: 20;

          transform:
            translateY(-50%);

          box-shadow:
            0 5px 18px
            rgba(
              15,
              23,
              42,
              0.12
            );

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }


        .review-arrow:hover {
          transform:
            translateY(-50%)
            scale(1.08);

          box-shadow:
            0 8px 24px
            rgba(
              15,
              23,
              42,
              0.18
            );
        }


        .review-arrow:active {
          transform:
            translateY(-50%)
            scale(0.96);
        }


        /* =====================================================
           DESKTOP ARROWS
        ===================================================== */

        .review-arrow-left {
          left: calc(50% - 360px);
        }


        .review-arrow-right {
          right: calc(50% - 360px);
        }


        /* =====================================================
           PLATFORM BUTTONS
        ===================================================== */

        .platform-buttons {
          display: flex;

          align-items: center;

          justify-content: center;

          gap: 16px;

          margin-top: 26px;
        }


        .platform-button {
          width: 44px;

          height: 44px;

          padding: 0;

          border: 1.5px solid #e2e8f0;

          border-radius: 50%;

          background: #ffffff;

          display: flex;

          align-items: center;

          justify-content: center;

          cursor: pointer;

          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }


        .platform-button:hover {
          transform: translateY(-2px) scale(1.05);

          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);

          border-color: #cbd5e1;
        }


        .platform-button.active {
          background: #ffffff;

          border-color: #4285f4;

          box-shadow:
            0 0 0 3px rgba(66, 133, 244, 0.2),
            0 6px 18px rgba(0, 0, 0, 0.08);
        }


        /* =====================================================
           BRAND ICONS
        ===================================================== */

        .clutch-icon,
        .trustpilot-icon,
        .google-icon {
          width: 28px;

          height: 28px;

          display: flex;

          align-items: center;

          justify-content: center;
        }

        .clutch-icon svg,
        .trustpilot-icon svg,
        .google-icon svg {
          width: 24px;

          height: 24px;

          display: block;
        }


        /* =====================================================
           2XL
           >= 1536px
        ===================================================== */

        @media (min-width: 1536px) {

          .client-reviews {
            min-height: 70vh;

            padding:
              65px
              30px;
          }


          .reviews-container {
            max-width: 1300px;
          }


          .reviews-heading {
            margin-bottom: 34px;
          }


          .reviews-heading h2 {
            max-width: 950px;

            font-size: 44px;
          }


          .reviews-heading p {
            max-width: 620px;

            font-size: 13px;
          }


          .review-card {
            width: 680px;
          }


          .review-arrow {
            width: 38px;

            height: 38px;
          }


          .review-arrow-left {
            left:
              calc(50% - 395px);
          }


          .review-arrow-right {
            right:
              calc(50% - 395px);
          }


          .platform-buttons {
            margin-top: 25px;
          }
        }


        /* =====================================================
           XL
           1280px - 1535px
        ===================================================== */

        @media
          (min-width: 1280px)
          and (max-width: 1535px) {

          .client-reviews {
            padding:
              58px
              24px;
          }


          .reviews-heading {
            margin-bottom: 32px;
          }


          .reviews-heading h2 {
            max-width: 900px;

            font-size: 42px;
          }


          .reviews-heading p {
            font-size: 12.5px;
          }


          .review-card {
            width: 620px;
          }


          .review-arrow {
            width: 36px;

            height: 36px;
          }


          .review-arrow-left {
            left:
              calc(50% - 360px);
          }


          .review-arrow-right {
            right:
              calc(50% - 360px);
          }
        }


        /* =====================================================
           LG
           1024px - 1279px
        ===================================================== */

        @media
          (min-width: 1024px)
          and (max-width: 1279px) {

          .client-reviews {
            padding:
              52px
              24px;
          }


          .reviews-container {
            max-width: 1000px;
          }


          .reviews-heading {
            margin-bottom: 28px;
          }


          .reviews-heading h2 {
            max-width: 800px;

            font-size: 38px;

            letter-spacing: -1.1px;
          }


          .reviews-heading p {
            max-width: 560px;

            font-size: 12px;
          }


          .review-card {
            width: 570px;
          }


          .review-arrow {
            width: 34px;

            height: 34px;
          }


          .review-arrow-left {
            left: 2%;
          }


          .review-arrow-right {
            right: 2%;
          }


          .platform-buttons {
            margin-top: 22px;
          }
        }


        /* =====================================================
           MD
           768px - 1023px
        ===================================================== */

        @media
          (min-width: 768px)
          and (max-width: 1023px) {

          .client-reviews {
            min-height: 70vh;

            padding:
              48px
              20px;
          }


          .reviews-container {
            max-width: 820px;
          }


          .reviews-heading {
            margin-bottom: 26px;
          }


          .reviews-heading h2 {
            max-width: 700px;

            font-size: 35px;

            letter-spacing: -0.9px;
          }


          .reviews-heading p {
            max-width: 520px;

            font-size: 11.5px;
          }


          .review-card {
            width: 520px;
          }


          .review-arrow {
            width: 32px;

            height: 32px;
          }


          .review-arrow-left {
            left: 1%;
          }


          .review-arrow-right {
            right: 1%;
          }


          .platform-buttons {
            margin-top: 20px;
          }
        }


        /* =====================================================
           SM
           640px - 767px
        ===================================================== */

        @media
          (min-width: 640px)
          and (max-width: 767px) {

          .client-reviews {
            min-height: 70vh;

            padding:
              42px
              16px;
          }


          .reviews-heading {
            margin-bottom: 23px;
          }


          .reviews-heading h2 {
            max-width: 600px;

            font-size: 31px;

            line-height: 1.1;

            letter-spacing: -0.8px;
          }


          .reviews-heading p {
            max-width: 480px;

            font-size: 10.5px;
          }


          .review-area {
            padding:
              0 12px;
          }


          .review-card {
            width:
              min(
                500px,
                calc(100vw - 76px)
              );

            max-width: 500px;
          }


          .review-arrow {
            width: 30px;

            height: 30px;
          }


          .review-arrow-left {
            left: 0;
          }


          .review-arrow-right {
            right: 0;
          }


          .platform-buttons {
            margin-top: 19px;

            gap: 11px;
          }


          .platform-button {
            width: 36px;

            height: 36px;
          }
        }


        /* =====================================================
           MOBILE
           < 640px
        ===================================================== */

        @media (max-width: 639px) {

          .client-reviews {
            min-height: 70vh;

            padding:
              40px
              10px
              38px;
          }


          .reviews-container {
            max-width: 100%;
          }


          .reviews-heading {
            margin-bottom: 21px;
          }


          .reviews-heading h2 {
            max-width: 390px;

            font-size: 28px;

            line-height: 1.1;

            letter-spacing: -0.7px;
          }


          .reviews-heading p {
            max-width: 360px;

            margin-top: 10px;

            font-size: 10.5px;

            line-height: 1.5;
          }


          .review-area {
            width: 100%;

            padding:
              0 5px;
          }


          .review-card {
            width:
              calc(100vw - 58px);

            max-width: 500px;

            min-width: 280px;

            aspect-ratio:
              920 / 810;

            border-radius: 12px;
          }


          .review-arrow {
            width: 29px;

            height: 29px;
          }


          .review-arrow-left {
            left: 0;
          }


          .review-arrow-right {
            right: 0;
          }


          .platform-buttons {
            margin-top: 18px;

            gap: 10px;
          }


          .platform-button {
            width: 35px;

            height: 35px;
          }
        }


        /* =====================================================
           SMALL MOBILE
           <= 380px
        ===================================================== */

        @media (max-width: 380px) {

          .client-reviews {
            min-height: 70vh;

            padding:
              32px
              7px
              32px;
          }


          .reviews-heading {
            margin-bottom: 18px;
          }


          .reviews-heading h2 {
            max-width: 335px;

            font-size: 24px;

            line-height: 1.12;

            letter-spacing: -0.5px;
          }


          .reviews-heading p {
            max-width: 315px;

            font-size: 9.5px;
          }


          .review-card {
            width:
              calc(100vw - 48px);

            min-width: 270px;
          }


          .review-arrow {
            width: 27px;

            height: 27px;
          }


          .review-arrow-left {
            left: -1px;
          }


          .review-arrow-right {
            right: -1px;
          }


          .platform-buttons {
            margin-top: 16px;

            gap: 8px;
          }


          .platform-button {
            width: 32px;

            height: 32px;
          }


          .clutch-icon,
          .trustpilot-icon,
          .google-icon {
            width: 24px;

            height: 24px;
          }


          .clutch-icon {
            font-size: 10px;
          }


          .trustpilot-icon {
            font-size: 21px;
          }


          .google-icon {
            font-size: 17px;
          }
        }

      `}</style>
    </section>
  );
}