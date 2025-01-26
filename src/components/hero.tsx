import React from "react";

type Props = {
  title: string;
  description: string;
};

export const Hero = ({ title, description }: Props) => {
  return (
    <section className="bg-background p-4 !pt-12 !pb-8 sm:p-6">
      <h1 className="font-lora text-6xl font-semibold">{title}</h1>
      <h2 className="text-medium">{description}</h2>
    </section>
  );
};
