import assert from "node:assert/strict"
import { test } from "node:test"
import { StringUtil } from "mfront-core"

test("camelToKebab preserves SEMS toast positions, digits and acronym behavior", () => {
    for (const [input, expected] of [
        ["", ""], ["topRight", "top-right"], ["bottomCenter", "bottom-center"],
        ["field12Name", "field-12-name"], ["userID", "user-id"],
        ["HTTPServer", "httpserver"], ["aBC2D", "a-bc2-d"]
    ]) {
        assert.equal(StringUtil.camelToKebab(input), expected)
    }
})

test("convert field names and positions between common identifier styles", () => {
    assert.equal(StringUtil.camelToSnake("studentId"), "student_id")
    assert.equal(StringUtil.camelToSnake("field12Name"), "field_12_name")
    assert.equal(StringUtil.snakeToCamel("field_12_name"), "field12Name")
    assert.equal(StringUtil.kebabToCamel("top-right"), "topRight")
    assert.equal(StringUtil.kebabToCamel("field-12-name"), "field12Name")
    assert.equal(StringUtil.snakeToCamel("top-right"), "top-right")
    assert.equal(StringUtil.kebabToCamel("student_id"), "student_id")
})

test("toHumanReadable creates display labels from identifiers", () => {
    for (const [input, expected] of [
        ["studentFirstName", "Student First Name"],
        ["StudentFirstName", "Student First Name"],
        ["student_first_name", "Student First Name"],
        ["STUDENT_FIRST_NAME", "Student First Name"],
        ["  student--first.name__ ", "Student First Name"],
        ["HTTPServerURL", "HTTP Server URL"],
        ["student ID", "Student ID"],
        ["API", "API"],
        ["grade12Result", "Grade 12 Result"],
        ["শিক্ষার্থীর_নাম", "শিক্ষার্থীর নাম"],
        ["", ""],
        ["  ._- ", ""]
    ]) {
        assert.equal(StringUtil.toHumanReadable(input), expected)
    }
})

test("capitalize preserves the rest of the label", () => {
    assert.equal(StringUtil.capitalize("student ID"), "Student ID")
    assert.equal(StringUtil.capitalize(""), "")
    assert.equal(StringUtil.capitalize("𐐨abc"), "𐐀abc")
})

test("isBlank recognizes missing and whitespace-only values", () => {
    for (const value of [undefined, null, "", " \t\n", "\u00a0"]) {
        assert.equal(StringUtil.isBlank(value), true)
    }
    assert.equal(StringUtil.isBlank(" 0 "), false)
})

test("truncate counts the ellipsis and preserves whole graphemes", () => {
    assert.equal(StringUtil.truncate("Hello World", 6), "Hello…")
    assert.equal(StringUtil.truncate("Hello", 5), "Hello")
    assert.equal(StringUtil.truncate("Hi", 0), "")
    assert.equal(StringUtil.truncate("Hi", 1), "…")
    assert.equal(StringUtil.truncate("কাXY", 2), "কা…")
    assert.equal(StringUtil.truncate("👩‍💻XY", 2), "👩‍💻…")
    assert.equal(StringUtil.truncate("👩‍💻X", 2), "👩‍💻X")
    for (const limit of [-1, 0.5, NaN, Infinity]) {
        assert.throws(() => StringUtil.truncate("Hi", limit), RangeError)
    }
})
