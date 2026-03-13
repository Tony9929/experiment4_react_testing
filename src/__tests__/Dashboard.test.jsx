
import renderer from "react-test-renderer"
import Dashboard from "../components/Dashboard"

test("loading snapshot",()=>{
  const tree = renderer.create(<Dashboard state="loading"/>).toJSON()
  expect(tree).toMatchSnapshot()
})

test("empty snapshot",()=>{
  const tree = renderer.create(<Dashboard state="empty"/>).toJSON()
  expect(tree).toMatchSnapshot()
})

test("error snapshot",()=>{
  const tree = renderer.create(<Dashboard state="error"/>).toJSON()
  expect(tree).toMatchSnapshot()
})

test("data snapshot",()=>{
  const tree = renderer.create(<Dashboard state="data" data={["Item1","Item2"]}/>).toJSON()
  expect(tree).toMatchSnapshot()
})
