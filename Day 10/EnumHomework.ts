enum Environment {
    stage1 = "LOCAL",
    stage2 = "DEVELOPMENT",
    stage3 = "STAGING",
    stage4 = "PRODUCTION",
 
}
function runTests(value: Environment): void {
 console.log("Running tests in " + value);

}
runTests(Environment.stage1)
runTests(Environment.stage2)
runTests(Environment.stage3)
runTests(Environment.stage4)
