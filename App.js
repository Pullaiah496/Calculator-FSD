import React from &quot;react&quot;;
import { useState } from &quot;react&quot;;
import ./index.css;
function App(){
const [input,setinput]=useState(&quot;&quot;);
const [result,setresult]=useState(&quot;&quot;);
const adding=(value)=&gt;{
    setinput((input)=&gt;input+value);
};
const clearall=()=&gt;{
    setinput(&quot;&quot;);
};
const clearone=()=&gt;{
    setinput(input.slice(0,-1));
};
const calculate=()=&gt;{
    try{
    setresult(eval(input));
    }
    catch{
        setresult(&quot;Error&quot;);
    }
};
return(
    &lt;div className=&quot;main&quot;&gt;
        &lt;div className=&quot;input&quot;&gt;{input}&lt;/div&gt;
        &lt;div className=&quot;result&quot;&gt;{result}&lt;/div&gt;
        &lt;div className=&quot;buttons&quot;&gt;
            &lt;div&gt;
        &lt;button onClick={clearall}&gt;C&lt;/button&gt;
        &lt;button onClick={clearone}&gt;⌫&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;%&quot;)}&gt;%&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;/&quot;)}&gt;÷&lt;/button&gt;
        &lt;/div&gt;
        &lt;div&gt;
        &lt;button onClick={() =&gt; adding(&quot;7&quot;)}&gt;7&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;8&quot;)}&gt;8&lt;/button&gt;

        &lt;button onClick={() =&gt; adding(&quot;9&quot;)}&gt;9&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;*&quot;)}&gt;x&lt;/button&gt;
        &lt;/div&gt;
        &lt;div&gt;
        &lt;button onClick={() =&gt; adding(&quot;4&quot;)}&gt;4&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;5&quot;)}&gt;5&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;6&quot;)}&gt;6&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;-&quot;)}&gt;-&lt;/button&gt;
        &lt;/div&gt;
        &lt;div&gt;
        &lt;button onClick={() =&gt; adding(&quot;1&quot;)}&gt;1&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;2&quot;)}&gt;2&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;3&quot;)}&gt;3&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;+&quot;)}&gt;+&lt;/button&gt;
        &lt;/div&gt;
        &lt;div&gt;
        &lt;button onClick={() =&gt; adding(&quot;0&quot;)}&gt;0&lt;/button&gt;
        &lt;button onClick={() =&gt; adding(&quot;.&quot;)}&gt;.&lt;/button&gt;
        &lt;button onClick={calculate}&gt;=&lt;/button&gt;
        &lt;/div&gt;
        &lt;/div&gt;
    &lt;/div&gt;
);
}
export default App;