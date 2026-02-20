import Goal from './goal.jsx';
import Failedgoal from './failedgoal.jsx';

function Football(props){
    const isgoal =props.isgoal;
   if(isgoal){
    return <Goal/>
   }
   else{
    return <Failedgoal/>
   }
}

export default Football;