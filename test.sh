#clear
#sleep 0.3

rm -rf coverage/
bun test --coverage --coverage-reporter lcov --concurrent --max-concurrency 1 $(find tests -name "*.test.ts" | sort)
genhtml coverage/lcov.info --output-directory coverage/htmls
