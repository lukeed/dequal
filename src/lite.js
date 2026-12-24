var has = Object.prototype.hasOwnProperty;

export function dequal(foo, bar) {
	var ctor, len, tmp, keys;
	if (foo === bar) return true;

	if (foo && bar && (ctor=foo.constructor) === bar.constructor) {
		if (ctor === Date) return foo.getTime() === bar.getTime();
		if (ctor === RegExp) return foo.toString() === bar.toString();

		if (ctor === Array) {
			if ((len=foo.length) === bar.length) {
				while (len-- && dequal(foo[len], bar[len]));
			}
			return len === -1;
		}

		if (!ctor || typeof foo === 'object') {
			len = 0;
			for (ctor in foo) {
				if (has.call(foo, ctor) && ++len && !has.call(bar, ctor)) return false;
				if (!(ctor in bar) || !dequal(foo[ctor], bar[ctor])) return false;
			}
			if (Object.keys(bar).length !== len) return false;
			if (!Object.getOwnPropertySymbols) return true;
			keys = Object.getOwnPropertySymbols(foo);
			len = 0;
			for (tmp=0; tmp < keys.length; tmp++) {
				ctor = keys[tmp];
				if (Object.prototype.propertyIsEnumerable.call(foo, ctor)) {
					len++;
					if (!has.call(bar, ctor) || !dequal(foo[ctor], bar[ctor])) return false;
				}
			}
			keys = Object.getOwnPropertySymbols(bar);
			for (tmp=0; tmp < keys.length; tmp++) {
				if (Object.prototype.propertyIsEnumerable.call(bar, keys[tmp])) len--;
			}
			return len === 0;
		}
	}

	return foo !== foo && bar !== bar;
}
