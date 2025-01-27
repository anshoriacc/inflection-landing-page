type Props = {
  about: string;
};

export const CourseAbout = ({ about }: Props) => {
  return (
    <section className="bg-background space-y-4 px-4 py-20 sm:px-6">
      <h2>
        What you&apos;ll learn
      </h2>

      <p className="md:w-2/3">{about}</p>
    </section>
  );
};
