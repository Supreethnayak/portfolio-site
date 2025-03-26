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

        <div class="w-full md:w-1/2 p-4 flex flex-col justify-center">
          <span class="text-3xl font-bold mb-4">
            Software Developer @Updapt CSR.
          </span>
          <span class="text-1xl font-bold">April 2022 - Present</span>
          <p class="w-[90%]">
            <span class="font-semibold flex justify-center">
              What I’ve Worked On
            </span>{" "}
            <br />
            🔹 Role-Based Access Control – Implemented secure authentication,
            JWT-based authorization, and role-specific permissions for user
            management. <br />
            🔹 Real-Time Communication – Integrated Socket.io to enable instant
            updates, live notifications, and seamless user interactions. <br />
            🔹 API Optimization & Rate Limiting – Utilized Redis caching and
            request throttling to enhance system performance and prevent abuse.{" "}
            <br />
            🔹 Automated Email Reminders & Task Scheduling – Implemented AWS
            Lambda & SES to send scheduled email reminders, ensuring timely
            notifications and task automation. <br />
            🔹Data Visualization – Built interactive dashboards and trend
            analysis charts using Chart.js for better decision-making. <br />
            🔹 User Engagement & UI/UX Enhancements – Developed session-based
            notifications, announcement pop-ups, and persistent preferences to
            enhance user interaction. <br />
            🔹 UI Development & Component Libraries – Worked with Tailwind CSS,
            Material-UI, Bootstrap, Ant Design (AntD), daisyUI, and Chart.js to
            build responsive, visually appealing, and accessible user interfaces
            with reusable components. <br />
            🔹 Secure Payment & Transactions – Integrated Braintree for seamless
            checkout experiences, ensuring encrypted transactions and PCI
            compliance. <br />
            🔹 Scalable Web Architecture – Designed modular, reusable components
            and optimized database queries to improve performance and
            scalability.
            {/* • Developed a Giphy clone using React, creating dynamic and
            responsive UI components.
            <br />
            • Integrated Giphy API to fetch trending GIFs and search for
            specific and related GIFs.
            <br />
            • Implemented features such as category-wise GIFs and sharing
            option.
            <br />• Technologies : React, Tailwind CSS, React icons package. */}
          </p>
        </div>
      </div>
    </>
  );
}
