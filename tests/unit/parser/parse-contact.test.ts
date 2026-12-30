
import { describe, expect, it } from "vitest";
import { parseContact } from "@/lib/parser/parse-contact";

describe("parseContact", () => {
    it("extracts all supported contact fields", () => {
        const result = parseContact([
            "Nguyễn Văn An",
            "an@example.com",
            "+61 412 345 678",
            "Location: Melbourne, Australia",
            "https://linkedin.com/in/nguyen-van-an",
            "https://github.com/example",
        ]);

        expect(result).toEqual({
            fullName: "Nguyễn Văn An",
            email: "an@example.com",
            phone: "+61 412 345 678",
            location: "Melbourne, Australia",
            linkedIn: "https://linkedin.com/in/nguyen-van-an",
            website: "https://github.com/example",
        });
    });

    it("extracts an explicitly labelled name", () => {
        expect(
            parseContact(["Name: Nguyen Van An"]).fullName
        ).toBe("Nguyen Van An");
    });

    it("preserves Vietnamese names", () => {
        expect(
            parseContact(["Họ và tên: Nguyễn Văn An"]).fullName
        ).toBe("Nguyễn Văn An");
    });

    it("extracts a Vietnamese phone number", () => {
        const result = parseContact([
            "Nguyễn Văn An",
            "0912 345 678",
        ]);

        expect(result.phone).toBe("0912 345 678");
    });

    it("extracts a Vietnamese address label", () => {
        expect(
            parseContact([
                "Địa chỉ: Thành phố Hồ Chí Minh",
            ]).location
        ).toBe("Thành phố Hồ Chí Minh");
    });

    it("does not classify LinkedIn as a personal website", () => {
        const result = parseContact([
            "https://linkedin.com/in/example",
        ]);

        expect(result.linkedIn).toBe(
            "https://linkedin.com/in/example"
        );
        expect(result.website).toBe("");
    });

    it("handles missing contact information", () => {
        const result = parseContact(["Nguyễn Văn An"]);

        expect(result.fullName).toBe("Nguyễn Văn An");
        expect(result.email).toBe("");
        expect(result.phone).toBe("");
        expect(result.location).toBe("");
        expect(result.linkedIn).toBe("");
        expect(result.website).toBe("");
    });

    it("returns empty fields for empty input", () => {
        expect(parseContact([])).toEqual({
            fullName: "",
            email: "",
            phone: "",
            location: "",
            linkedIn: "",
            website: "",
        });
    });
});
