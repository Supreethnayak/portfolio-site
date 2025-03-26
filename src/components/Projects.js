export default function Projects() {
  const commonStyle = {
    color: "#0099fe",
  };
  return (
    <>
      <div
        id="projects"
        class="flex justify-center md:p-8 mb-4 container m-auto items-center"
      >
        <div class="flex flex-col items-center">
          <div class="flex flex-col items-center mb-10">
            <h2 class="text-3xl font-bold" style={commonStyle}>
              PROJECTS
            </h2>
          </div>
          <div class="flex flex-wrap">
            {/* Project 1 */}
            <div class="flex flex-col items-center w-full md:w-1/2 p-4">
              <img
                src="assets\images\project1.jpg"
                alt="Project Image 1"
                class="w-4/5 h-auto hover:drop-shadow-lg transition-all rounded-md"
              />
            </div>
            <div class="w-full md:w-1/2 p-4">
              <h3 class="text-xl font-semibold mb-2">
                DevMatch |{" "}
                <a
                  href="https://github.com/Supreethnayak/DevTinder-Backend"
                  target="_blank"
                  style={{ ...commonStyle, cursor: "pointer" }}
                >
                  Link
                </a>
              </h3>
              <p class="w-[90%]">
                🔹 Created a platform for developers to connect based on similar
                interests and skills, with a chat feature.
                <br />
                🔹 Used Socket.io to build a real-time chat feature, allowing
                developers to message each other instantly.
                <br />
                🔹 Utilized JWT stored in cookies to authenticate API requests,
                optimizing security and performance by 40%.
                <br />🔹 Built a responsive UI using React, Tailwind CSS, and
                daisyUI for a modern and user-friendly experience.
              </p>
            </div>

            {/* Project 2 */}
            <div class="flex flex-col items-center w-full md:w-1/2 p-4">
              <img
                src="assets\images\project2.jpg"
                alt="Project Image 2"
                class="w-4/5 h-auto hover:drop-shadow-lg transition-all rounded-md"
              />
            </div>
            <div class="w-full md:w-1/2 p-4">
              <h3 class="text-xl font-semibold mb-2">
                Full Stack E-commerce App |{" "}
                <a
                  href="https://github.com/Supreethnayak/MERN-E-commerce"
                  target="_blank"
                  style={{ ...commonStyle, cursor: "pointer" }}
                >
                  Link
                </a>
              </h3>
              <p class="w-[90%]">
                🔹 Developed a shopping app with an Admin panel to create
                products and manage orders, with order tracking.
                <br />
                🔹 Secured admin and user logins using JWT authentication and
                Bcrypt for password encryption.
                <br />
                🔹 Integrated Braintree to handle payments and
                braintree-web-drop-in-react for checkout functionality.
                <br />🔹 Designed a responsive UI with React, Bootstrap, and Ant
                Design (AntD) for a clean, user-friendly interface.
              </p>
            </div>

            {/* Project 3 */}
            <div class="flex flex-col items-center w-full md:w-1/2 p-4">
              <img
                src="assets\images\project3.jpg"
                alt="Project Image 3"
                class="w-4/5 h-auto hover:drop-shadow-lg transition-all rounded-md"
              />
            </div>
            <div class="w-full md:w-1/2 p-4">
              <h3 class="text-xl font-semibold mb-2">
                Giphy Clone |{" "}
                <a
                  href="https://giphy-clone-react.netlify.app/"
                  target="_blank"
                  style={{ ...commonStyle, cursor: "pointer" }}
                >
                  Link
                </a>
              </h3>
              <p class="w-[90%]">
                🔹 Developed a responsive Giphy clone using React, allowing users
                to search and share GIFs effortlessly.
                <br />
                🔹 Integrated Giphy's API to fetch real-time trending GIFs,
                keeping users updated with popular content.
                <br />🔹 Implemented GIF search by keywords and categories to
                improve content discovery and user engagement.
              </p>
            </div>

            {/* Project 4 */}
            <div class="flex flex-col items-center w-full md:w-1/2 p-4">
              <img
                src="assets\images\project4.png"
                alt="Project Image 4"
                class="w-4/5 h-auto hover:drop-shadow-lg transition-all rounded-md"
              />
            </div>
            <div class="w-full md:w-1/2 p-4">
              <h3 class="text-xl font-semibold mb-2">
                Shopping app using Redux |{" "}
                <a
                  href="https://shopping-app-reactredux.netlify.app/"
                  target="_blank"
                  style={{ ...commonStyle, cursor: "pointer" }}
                >
                  Link
                </a>
              </h3>
              <p class="w-[90%]">
                🔹 Developed a shopping app using React and Redux with product
                browsing and checkout features.
                <br />
                🔹 Utilized Redux Toolkit to manage state efficiently, ensuring
                smooth data flow with a well-structured store.
                <br />🔹 Designed an interactive homepage and cart page for easy
                product display and seamless user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
