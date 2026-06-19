// const App = () => {
//     const course = "Half Stack application development"
//     const part1 = "Fundamentals of React"
//     const exercises1 = 10
//     const part2 = "Using props to pass data"
//     const exercises2 = 7
//     const part3 = "State of a component"
//     const exercises3 = 14

//     return (
//             <div>
//       <h1>{course}</h1>
//       <p>
//         {part1} {exercises1}
//       </p>
//       <p>
//         {part2} {exercises2}
//       </p>
//       <p>
//         {part3} {exercises3}
//       </p>
//       <p>Number of exercises {exercises1 + exercises2 + exercises3}</p>
//     </div>
//     )
// }

const App = () => {
    const course = "Half Stack application development"
    const part1 = 'Fundamentals of React'
    const exercises1 = 10
    const part2 = 'Using props to pass data'
    const exercises2 = 7
    const part3 = 'State of a component'
    const exercises3 = 14
    return (
        <div>
            <Header course={course} />
            <Content p1={part1} e1={exercises1}
                p2={part2} e2={exercises2}
                p3={part3} e3={exercises3}/>
            <Total total={exercises1 + exercises2 + exercises3} />
        </div>
    )
}

const Header = (props) => <h1>{props.course}</h1>
const Content = (props) => {
    return (
        <>
            <Part part={props.p1} exercises={props.e1} />
            <Part part={props.p2} exercises={props.e2} />
            <Part part={props.p3} exercises={props.e3} />
        </>
    )
}

const Total = (props) => <p>Number of exercises {props.total}</p>
const Part = (props) => <p>{props.part} {props.exercises}</p>

export default App
