import Calculator from "../assets/Projects/Calculator.png"
import Todo_App from "../assets/Projects/Todo_App.png"
import Portfolio_img from "../assets/Projects/Portfolio_img.png"






const projects = [
    {
        img: Calculator,
        name: "Calculator",
        demo: "https://safiya-7786.github.io/calculator/",
        code: "",
        description: "Calculator – A simple calculator built using HTML, CSS, and JavaScript to perform basic arithmetic operations with a clean interface..",
        style: {
            shadow: "shadow-[#3498AB]",
            cover: "from-[#3498AB]",
            display: " hidden group-hover:flex"
        }
    },
    {
        img: Todo_App,
        name: "Swiggy Clone",
        demo: "",
        code: "",
        description: "Todo App – A task management application built using React JS, enabling users to add, edit, delete, and manage tasks with dynamic state updates.",
        style: {
            shadow: "shadow-[#5E4746]",
            cover: "from-[#5E4746]",
            display: " hidden group-hover:flex"
        }
    },
    {
        img: Portfolio_img,
        name: "Portfolio_img",
        demo: "",
        code: "",
        description: "Portfolio Website – A personal portfolio built using React and Tailwind CSS, showcasing projects, skills, and profile with a modern component-based structure.",
        style: {
            shadow: "shadow-[#FB923C]",
            cover: "from-[#FB923C]",
            display: " hidden group-hover:flex"
        }
    },


]
export default projects;