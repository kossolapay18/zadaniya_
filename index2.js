
function deepClone(obj, map = new WeakMap()) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (map.has(obj)) {
        return map.get(obj);
    }

    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    let clone;

    if (obj instanceof Map) {
        clone = new Map();
        map.set(obj, clone);

        obj.forEach((value, key) => {
            clone.set(deepClone(key, map), deepClone(value, map));
        });

        return clone;
    }

    if (obj instanceof Set) {
        clone = new Set();
        map.set(obj, clone);

        obj.forEach(value => {
            clone.add(deepClone(value, map));
        });

        return clone;
    }

    clone = Array.isArray(obj)
        ? []
        : Object.create(Object.getPrototypeOf(obj));

    map.set(obj, clone);

    Reflect.ownKeys(obj).forEach(key => {
        const descriptor = Object.getOwnPropertyDescriptor(obj, key);

        if ("value" in descriptor) {
            descriptor.value = deepClone(descriptor.value, map);
        }

        Object.defineProperty(clone, key, descriptor);
    });

    return clone;
}

const original = {
    name: "Дом",
    date: new Date(),
    numbers: [1, 2, 3],
    details: {
        color: "red"
    },
    map: new Map([["key", { value: 10 }]]),
    set: new Set([1, 2, 3])
};

original.self = original;

const copy = deepClone(original);

copy.details.color = "blue";
copy.numbers.push(4);

console.log(original.details.color);
console.log(original.numbers);
console.log(copy.self === copy);
