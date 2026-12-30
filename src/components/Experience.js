export default function Experience() {
  const commonStyle = {
    color: "#0099fe",
  };
  return (
    <>
      {/* Experience */}
      <div id="experience" class="flex flex-col  items-center bg-gray-200 p-8">
        <div class="mb-10">
          <h2 class="text-3xl font-bold" style={commonStyle}>
            EXPERIENCE
          </h2>
        </div>

        <div class="w-full md:w-2/3 p-4 flex flex-col gap-10">
          <div>
            <span class="text-3xl font-bold mb-2 block">Software Engineer I @Diligent</span>
            <span class="text-lg font-bold block">June 2025 – Present</span>
            <span class="block mb-4">Bengaluru, Karnataka, India</span>
            <p class="w-[90%]">
              <span class="font-semibold flex justify-center mb-2">What I’ve Worked On</span>
              🔹 Contributing to the full stack development of scalable, secure, and maintainable enterprise applications.
              <br />
              🔹 Developing reusable UI components and shared packages for integration across multiple applications.
              <br />
              🔹 Designing and developing backend APIs, database models, and business logic.
              <br />
              🔹 Implementing authentication, authorization, and secure application workflows.
              <br />
              🔹 Collaborating with cross-functional teams to deliver end-to-end features and improve application quality.
              <br />
              🔹 Conducting code reviews and following engineering best practices.
              <br /><br />
              <span class="font-semibold">Technologies:</span>{" "}
              React.js, TypeScript, Node.js, PostgreSQL, Prisma, REST APIs, Git, GitHub Packages.
            </p>
          </div>
          <div>
            <span class="text-3xl font-bold mb-2 block">Full Stack Developer @Updapt</span>
            <span class="text-lg font-bold block">April 2022 – June 2025</span>
            <span class="block mb-4">Mangaluru, Karnataka, India</span>
            <p class="w-[90%]">
              <span class="font-semibold flex justify-center mb-2">What I’ve Worked On</span>
              🔹 Developed scalable and responsive full stack web applications using the MERN stack.
              <br />
              🔹 Designed and optimized MongoDB data models for efficient data processing.
              <br />
              🔹 Developed secure and maintainable REST APIs.
              <br />
              🔹 Implemented automated email notifications and backend workflows using AWS services.
              <br />
              🔹 Developed Excel-based reporting and bulk data import functionality.
              <br />
              🔹 Implemented role-based access control and JWT authentication.
              <br />
              🔹 Improved application performance using Redis caching and API rate limiting.
              <br />
              🔹 Developed reusable UI components and interactive dashboards.
              <br /><br />
              <span class="font-semibold">Technologies:</span>{" "}
              React.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB, Redis, REST APIs, JWT, AWS (S3, SES, Lambda).
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
