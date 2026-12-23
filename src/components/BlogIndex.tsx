"use client";

import Link from "next/link";
import { useState } from "react";
import { BlogCover, FeaturedCover, type BlogCoverData } from "./BlogCover";
import { ChevronRight } from "./icons";
import { Pill } from "./ui";

// The blog page (GuideHub in GuidePage.tsx): topic buttons that filter in place, the featured guide, then one grid
// of every other guide. All cards are in the HTML; the filter only hides them.

export type BlogCardData = {
  href: string;
  title: string;
  body: string;
  topic: string;
  topicName: string;
  minutes: number;
  cover: BlogCoverData;
};

type Props = {
  topics: { id: string; name: string; count: number }[];
  featured: BlogCardData & { updated: string };
  cards: BlogCardData[];
};

const shown = (filter: string, topic: string) => filter === "all" || filter === topic;

export function BlogIndex({ topics, featured, cards }: Props) {
  const [filter, setFilter] = useState("all");
  const total = cards.length + 1;

  return (
    <>
      <div className="bl-chips container" role="group" aria-label="Filter guides by topic">
        {[{ id: "all", name: "All", count: total }, ...topics].map((t) => (
          <button
            key={t.id}
            type="button"
            className={filter === t.id ? "bl-chip is-on" : "bl-chip"}
            aria-pressed={filter === t.id}
            onClick={() => setFilter(t.id)}
          >
            {t.name}
            <span>{t.count}</span>
          </button>
        ))}
      </div>

      <div className="container bl-feat-wrap" hidden={!shown(filter, featured.topic)}>
        <Link href={featured.href} className="bl-feat">
          <FeaturedCover />
          <div className="bl-feat__body">
            <Pill dark>Start here</Pill>
            <h2 className="bl-feat__title">{featured.title}</h2>
            <p className="bl-feat__text">{featured.body}</p>
            <p className="bl-feat__meta">
              <b>{featured.topicName}</b>
              <span aria-hidden="true">·</span>
              <span>{featured.minutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>Updated {featured.updated}</span>
            </p>
            <span className="btn-primary bl-feat__go">
              <span className="btn-primary__icon">
                <ChevronRight />
              </span>
              <span className="btn-primary__label">Read the guide</span>
            </span>
          </div>
        </Link>
      </div>

      <section className="container bl-all">
        <div className="bl-all__head">
          <Pill>All guides</Pill>
          <h2 className="h2 bl-all__title">Every guide, by topic.</h2>
        </div>
        <ul className="bl-grid">
          {cards.map((card) => (
            <li key={card.href} hidden={!shown(filter, card.topic)}>
              <Link href={card.href} className="bl-card">
                <BlogCover topic={card.topic} cover={card.cover} />
                <div className="bl-card__body">
                  <p className="bl-card__meta">
                    <b>{card.topicName}</b>
                    <span aria-hidden="true">·</span>
                    <span>{card.minutes} min read</span>
                  </p>
                  <h3 className="bl-card__title">{card.title}</h3>
                  <p className="bl-card__text">{card.body}</p>
                  <span className="bl-card__arrow" aria-hidden="true">
                    <ChevronRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
