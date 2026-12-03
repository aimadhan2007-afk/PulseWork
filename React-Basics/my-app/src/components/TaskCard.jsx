import {Card, CardContent, Typography} from "components/ui/card";
function TaskCard(id,name,message,age) {
  return (
    <>
        <Card>
            <CardContent>
                <h3>Task id:{id}</h3>
                <h3>Task name:{name}</h3>
                <p>Task message:{message}</p>
                <p>Task age:{age}</p>
            </CardContent>
        </Card>
    </>
  );
}

export default TaskCard