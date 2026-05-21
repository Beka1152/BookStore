class CardPayment {
    constructor() {
        this.type = 'card';
    }

    pay(amount) {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const expiryDate = document.getElementById('expiryDate').value.trim();
        const cvv = document.getElementById('cvv').value.trim();

        if (!cardNumber || !expiryDate || !cvv) {
            alert('⚠️ Пожалуйста, заполните все поля карты');
            return false;
        }

        if (cardNumber.replace(/\s/g, '').length !== 16) {
            alert('⚠️ Номер карты должен содержать 16 цифр');
            return false;
        }

        console.log(`💳 Обработка платежа по карте: ${cardNumber.slice(-4)}`);
        return true;
    }

    getReceipt() {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        return {
            method: 'Платёж по карте',
            details: `Карта: ****${cardNumber.slice(-4)}`,
            confirmation: 'Платёж прошел успешно'
        };
    }
}

class CashPayment {
    constructor() {
        this.type = 'cash';
    }

    pay(amount) {
        console.log(`💵 Оплата наличными при получении: ${amount} тг`);
        return true;
    }

    getReceipt() {
        return {
            method: 'Оплата при получении',
            details: 'Наличные деньги курьеру',
            confirmation: 'Курьер приносит посылку домой, вы платите наличными'
        };
    }
}

class CryptoPayment {
    constructor() {
        this.type = 'crypto';
    }

    pay(amount) {
        const walletAddress = document.getElementById('walletAddress').value.trim();

        if (!walletAddress) {
            alert('⚠️ Пожалуйста, укажите адрес кошелька');
            return false;
        }

        console.log(`₿ Обработка платежа крипто на адрес: ${walletAddress.slice(0, 10)}...`);
        return true;
    }

    getReceipt() {
        const walletAddress = document.getElementById('walletAddress').value.trim();
        return {
            method: 'Криптовалюта',
            details: `Кошелек: ${walletAddress.slice(0, 15)}...`,
            confirmation: 'Ожидание подтверждения транзакции блокчейном'
        };
    }
}

class PaymentFactory {
    static create(type) {
        switch (type) {
            case 'card':
                return new CardPayment();
            case 'cash':
                return new CashPayment();
            case 'crypto':
                return new CryptoPayment();
            default:
                throw new Error(`❌ Неизвестный тип платежа: ${type}`);
        }
    }
}

const books = [
    {
        id: 1,
        title: 'Мастер и Маргарита',
        author: 'Михаил Булгаков',
        genre: 'Художественная литература',
        price: 1200,
        imageUrl: 'https://cdn.litres.ru/pub/c/cover_415/72216508.jpg',
        letter: '',
        cover: 'cover-1'
    },
    {
        id: 2,
        title: '1984',
        author: 'Джордж Оруэлл',
        genre: 'Художественная литература',
        price: 990,
        imageUrl: 'https://simg.marwin.kz/media/catalog/product/cache/8d1771fdd19ec2393e47701ba45e606d/e/0/oruell_dj_1984_skotnyy_dvor_romany_povest.jpg',
        letter: '',
        cover: 'cover-2'
    },
    {
        id: 3,
        title: 'Алгоритмы и структуры данных',
        author: 'Роберт Седжвик',
        genre: 'Учебник',
        price: 2500,
        imageUrl: 'https://sun9-37.userapi.com/impg/KntFhW8GJZR2h0f2Y3vZhONW9o9wQeLQjrXuTg/4x5KmdpJKVg.jpg?size=341x500&quality=96&sign=be508f91718136114c2c0b37dcb69342&type=album',
        letter: '',
        cover: 'cover-3'
    },
    {
        id: 4,
        title: 'Python для начинающих',
        author: 'Билл Любанович',
        genre: 'Учебник',
        price: 1800,
        imageUrl: 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAbVwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAuAAAAQEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAIAAgAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAbX21kYXQSAAoKGB4t4AwQICBoQDLGNhIAAooooUDbSAlE1lJ2xPQDFru2vIn0DPAGn4gH5GJ0yL/g4Vs7bV+mgFBB3yIz0E+vKMTf4qlP3tg7vexvuPYS/+wIdzLdO5E86HYWcUkh68LJJly5WJw7aF1hrzTHnA/FlLouT01lNYHbb+MPDU6AbHALoqyLF+shVi40NOATXsKHbFZGCXTI/lbrbQWhyPiu9zY6/aJBCAz/3fizrnEzm/gb6ihOnnp5+bTNxyu8989dKjx7ihfKL4E/jHo2DyMOS5P8r/JHe/BTTHXMoFjHOCGodJ/SeprEpmRznt1vFrYsiE9kGO2UAPCEGLZ+g7yTvkjj6uih/Sjd4M+zlT+Myp+vgEcs53AbukhIOPJ4iESjtTfGGcZ543aAsjHTJ3HUgUKUMHITqwJ78aBI1egukcpEW1SXZJUteXJFXvz66XTk3kMr18ssf1Om0ZxtsnKMIpYJgXVx1yanJQcukv5+8AlJ3cvCbi3hIX9sRgQ3r+0SbWPh+3yssTgH511lhpomTLCjC6YffDI9DmSeSNZYqUtksW+XVJEiju20yGbjkWzsP8DOmlBzwQae+P4JBBOHDd1kzhZImF3UhO1iAKzA/SHVCn53X5NosVpHvtyAl1W8Y6a360kQ9P33NUZ9DHxLlpnt1yNGcgnew/+ZbjTky/43QE92at2MEdtVmimyR+B2eE/vPQpkXwXv6xMjMtv1XlJ9NNwJcZocmezOKu++xY7GwAk9BDVONs7c/BbX4EyufKLvHXNwmex0nhn5fAJYp6lw/+6DgOe42z9Rsp+SLPcrXx9WGWiKAtgcIecAXvTkI4POAHqZbPWFeWM52U66N9q+Q1AGvsJkPYw+LK08srkkAupBGTloXOzQfjCjOAeQivI+gjtOEihQKtuJ1BxAWB7mnoD9hn3pJ6WwDk0NqWqrayOs1JaOn+uwfiS6c6H8YDh9QQcTwGAP2LrVbIBu8f1yVX+h95YOqbIDZQevAfKeyOoZs9Xwod97iFjhmmyTzDnLDWC32cWb+49WRxO+weQOpQQcAcMqzz1C4++rR5D1sUEz9KJjw+0ZvOTXKMV+dQfEyZItJXg3Yx0P0mjAp++iF8nArMSUcCbImcdYRL3R5ia/wxWeAnksZqoFjgz46T0RLK/q1HoIRIUS0heLxbI0cT86xqvJ3LLAhf72VW9G01fduLoYr2RpLPWhYO+e65U5ZTX5Mr6aQaWMyfAurcct73qqFYRtNBW0Q2/4tFZhSccE1za2T36ik0E24ZxX42K87y9lvhWjfQq73GaAmhnLa4VROTVFXJD13Sih/w02/vfyrDln91V3iVY9roKUFb0MxB982r5FfdUD05hpby3c7PodaCbl0wzlYWCDnIM73kQvQx10p6BcSepXUvPlX6OaSGpB1v1ffTUfwnXL+0nTuMFzevecLdzibhjODhYEOPdL5yBD9v5hzqRIJ6dMBZIlNSfNlHyxmz6Fgb8OVZCazTgvvGDTzBUA65MERpd4CU/V5mysQ7VHrnBBbDSFZdC70o46ISZrYTExuNYXgPpM/TlOhrUeBsNQDc3efxrAhM7GpLX5G+7g8c9JCRq9hpc7W0CnLvEgUdhfF/2F2dojb/HFUm4mQ1uvrNsmJJvXXAaQjqW6q0AUOBXmm65gNj0CzSyhbldBxelZK8jmw1MIvUwhFQBTzCLti03PmE3UQFLmSBnaSS3BwgVe4JvAVHyIDwVO/p243L1c8Isd8aKtMFDNhL6/xCDt7VnGt32v+5lCe7oO6AXark6A6qeU40dMi7RTvn8BEttyZuAIl6/dmak2O4O0hcnWBiZdsafzbWPnCnpFUmhO1drOvvjeWgNKpdxT5QMYIUcsv/rWwRssVWA/vY3yhaARuMYDAW5dcRb0idXOU8Ri6ksGC6mfpMvPu8aUcsjpuuCJPbsgf7bo0acH4t3H2I0X/BTkBtozirCO+8qO/6FfD2cD9j4GdmIEERuvl7n/kAb0Oir7eW/D4vkqw1Z/py9zIgMjbGSVliSu5ysh0rJAJyqLzzQWocdbvwZfrCeJNVA1ixP1VZhPxPZpKhLQBCZHuJ/rBZLokZhT/x4E9mgGAEuo7rJr5bdMJ4ow+4gjrSmlFzB/D6nzTqJdo3VORN2H3yqq5LDxl1S1zQvXlAJaePnaeeot4sSPCw4pW1HD6cqzFSO6kJteug8gh2Gm8Nr/4om4s1fDzK7DInuims8gSx7fzqUDhwfthgFxuY2EXkunHIJQTyqrvW09VooV3XKCMeM4zMGcAuRM2/ckWtRly5bGAb1ZSN/U9FsBeOytWmBxp+u3wtiBVujCbqAYyn/2MtKhHjq8rLLylS8D4A9Tm/9LmhChYAHyUbXGS7Iqcfll+Yh5yhVSyguUxuvJpkBsXWj4hTwN2XubOCZpyoamfQeScw/5tWcbpmOGmU2G5wC+Z2QgzMJAaqIh/IPuRy7BSQrlOATHNLsD2UPstcZjWsvgRqw1RAsPtS3f1QUzqY/0jlvQQ+6+hC09o9NudfIGG8TJJw8R7lr3kevwmhp2MvheEToBmGNaAsH01s4rd8ZW8noGPKjMfQ4GZXD7uLfOIdXbNxYzdcqz8ODbwp4Tufu9vORn+2WXxP0XHY+1pitGl+qsPu0zKvFGr4D7RYblsV1lsZPSUuvZ5Oi3LRIo3qW8QaseLQDlHS4ZZ8jqCbNE6lFQg7cl2rSTcaJXd6nu0ZDWvCf3aajEYXBjyJnZMlDukTeukrHNABpgMP9hIPluBfvCblYe5o0XLuE/u4jPJaFYxzj1aJBAHDcojTxM54oLDdlzUssFYyFqbMcyjiChgBYP/CVY6SG5P+6oZaY5pXslEpbqeLYoUnpQE/PGL+Gc8T0DaG2Z4VlAhRRRig0Jk2jBWkmJSwN7LSj7eV3Hf6r8FZAIy76RkYFgy5IyelXX0y/8fSTDAeL0O+xAHN7rKvUXGSIG/007nGMjoisYVXWDP+u+YT6nqASLgTxm3R6JwHPv3PlA2OcT+Nw1QHVGWZg5Cc4chVIGzCOSnk5p5mlnktvNKGRWReks0cinq2fehTXNqmglZbYVns2bkQ235dZUze2ldXKXcwc8Itdi/WgASq0RLUPshVCZ8Cu+A3RCffFbrUIld2JKPQWE52+AfoReHOpumSHXUC3qKo6CF0ySwGoR0k84oBUysYPMwyBoXhAZ9JVhBvJicrHNZ9d4t/Mbo9Mctl1LISV9kb3YT6ka5IYwK7WMOolN2qD1yZ/36B5cXOjqM9WogLP3r2Q8asvq8PVq8YC9RugvXEN0yKw7Sa32UL8zYsWRlX2yiozfH2nyg10E26HA2s0dczwqP2qsPGXbH3CXzWo3uvLC8Fjca76YxfF/R8EGYPWwCvh6cKuzINpg4z7pq/EFpO+ROTzImIQawZVSYRpVgnNE9tUymGjDiyXYH0tQK4Y/2Bid5D/bhcVWAOpFraPZ90CYkBFXltqpUkB96pshS4OLVH/F4Xn7mJbkqw/bISq+ESX8n0O3FJb9X1aPYwajaESJE43UabjRv/ufZ23FM4BNgHq66ArOTmCCQWafxdATgCOp5bxZTw7ozNONcHdA9fgyFOAT/+RYa/8hg5ktyNwHpoqj6ZBTpIiPpSO/vRgoZOLaWdi0epxcMgSMer7mUVrDDraRg4V6GMHN2Weux/7hJTcFA0tQa78gOsQ5vr4PG2dpnkJ2sKrH5pQZqD88pKe+RhZl0RJj3bkJ84rABOuBoNrzg3OAmVy0b/4Y/NaiZEN3Bii34DybO54pu4Oo9cyvefnj3jPGIU5FTSbWp6ne1HicjpRkLsaF1kvKUoxEnx2JcTr+22v5gryaq6hE4VDgHSY3RfMarAch5dUkX3TqZHAbaaSgQSeic3bknA0TYAhaY/balPZcGBM/VcQVBHYHfeV+5BAn60lSAFhOwiwdBWD9L+//ltc+1f9gSJewe8M41+3F3J6bp6bxbg+LVjSXigMaB/UZ0Svzglvtl6CTj+n8VNW2WmXRPyEbY2MHe0iso5bupqv7/auQ3rGvm/UjETG5GCmkqR6UWwmAusH7ez/NkUQHffl3SHguGXknLE9kCyFgM24Fbe/j/UFHPyCrUFutGJsBzoCJqk/Vz7x4i0mypD5Ke90LsSmCo4yAtskejjqk8XaUu+XRRJwlxUwe7bKpd6iWivAA5l+LjY7lT/ukGIuIN4oQC0OhcRUWTgQgbYB2HT97fPL9FB4RohkNmZyvG7aW3Nb6XnHwu+1mP6VuLf6me36or9SKUwUwXMB51ETGxLjjQrPiNn06aPT2Mar1nykv9JEQCbsr3FBwU+4M4Q9i1nePpbonpPJGBRj6XdoJv2aFmFIOQvKq6T7+vObNiH7Nk/7eR1VWarM7Dh2QQa/nVXs6gPOqGqwMrLBkJdu/8EiR8Qja6xh3kPrN6iePoOy3IMYIRJ0ADJ3WXWlJWoXOMLHzZXAs+mhm1C5+QSyacYoBctLtSEEoUCaMdwEQvKIx8rcO47qQJsmhWJjAZT7639Rg3N8OItLagV+0y5w5wCFE50SgYyI3idAxwRrEVbcqlLiIbT5FF8AyXitScMTDeiX/cU41ueVCD0DecU3MvLSvd2HmHiuGNDipyO5jeAosPt/js1VG01vRL7vx0otflbxkxvqTWwB37zTLItjH2gC9Favm8fpP/ITLBO5ijdTuwMUdles6kyxpCrqwlX+gpeMjJHj1eUeddfM4QScgbtiHEc6v81t3PL80/X1e3k4nzQyK4byU7KGYNgktvfkRDIVxwSX4Atky7+eBXZ5sz3PlIOJu3nwCvyZTNeMpr3CqOwqUMg8eemwau3JPUpibpJid9XobX0RrR8ExIx11e4N5wgQPNGiVUSfl90mqywPU7H4fzc0ugpmzvWkZPGcuZjsfvQ2RrUOYyV4s+uiW/IguoqTJjJsfeStcQKq3MBNcTHbXjOLLxh67jFP92QrwdxHMe6gJzrioDxVomkvc5gfNLH8IYjzwFqdGKFiCvNF+5XqSSWCiNNqmj5D9MxNkfjf2kqMBZAszGj03Ks5J96Y0c9LjJiDiFNtbhk2yjQ6RGZB80+xYip8svCHV/x6+siEWdnnEistoOc7/W5FM5B7kukvWmqmF3nhBM6PCX8rrnrqbJJIKC1qpYyeltlzan7HUb3kYSZZgOpViYazHVzZ6WFOCbnT+Xhambt+xV8rS+d0N3ygPVtkZHAJRFmdNJnTweG2tOLHJ7oNoJMRkYTvbFYglMJi3ojGeLGJz4Gmh+mUgw6PZY48Il3Ol9kC7yuibbHb5qxO8EArw9cNfKYK/lsxDLeDyVDBguQfhJzlbqwzOztf73lg06JJITigpdBH8QGH+IWLB89DVgCacEDxZtePxuW3b35Leh9AV6UfI1tDhW/qsrkDH00pDLWZNvySDNZozWNCTc8d7KriEuLUApQOf09mjo4GsDA2NyXi+OsiYqj8pfpKytGjzffu52WYy9kZfWbl1o+OM4l2crCEFsHgDDR3CoJOr7Q3Lu3C1aYFVdiPMKFgoNpXY58zRJy3xFHqYNmrj1tpb3BdTjoleQtuc8GMifCOGSapcaoytJCvUgaYQRSnJeWbk7jEpF1uJoDVLhSMGAzZ6sAYNUPuqwyctCdicBUY+p6czTgegh4TWXwKyUQi7VrarraJ+F9OoEOl+FcCB+6+6QMSqDGQE7xutvMuIxCm3Gm9G3KL7l3xGa69E04vXNklQJQZkSOX4lUNJailxYO2AxmYJOxZmkOcmJFbPZaChLp3ikPGa1O1te5PixdR9TUgzWLUqRVJYs82Gj2Yb6nAiRr+Wj682WUhUaBrB3k39YeO9ZjDdvjM89iTzXgqLHmSLn2ytb9wKBxKeBtcwNvJI6CL2Y/L9FvNtyE1/bdXDbnHwHYugcoD8neggVawszkXLmYLKBWCjdEmJqoSNdSjHtzWChqCOVNcsirEPQZO1/Sb6yEmorAzqi+qKZXPYyYojimnEdR4FwLiGR5shHVfF2lYWxHmLRsokT0i35J6GpUys3MOhiW3lQsqLhLVGfzcnRbrtQ6+j/IjEqTj4E/lz88QnStEKuMSeL9ucft0DYLa38K2X9q0eUefdt2J0UQVW5VUnXaoZ6DD6rR32NSIOLm9AMJxGBNLFYmylJkcSubgmpHS1Kzq4PYKcCUc8ndQZjHOgE13nyfmoihAmgjCW8pJHeNfW9xlCnWRMjSTXeRkYDjjp73sXt/Lt3yum7demK3LKkNVHDO+MuxZS5QiktwyngxjOG/3i5LoSWsz8TeU3v3tSOkOWYzDtHpV8RmDFzfDT+sE2YOkE0nwK4ZOj8z1ctH4VXZ1/AafCFSSYz/MnSqDOrVVPYkeskCwa6PuC+TwMmH5xTm+w74bMXXBibTI9ooGiCdi8oP67WXQr84X1TQfE+eVd9IMBNKx7K4Qs1FQGsWrIey5f61YdvKaGWePqxC61o37dVIsiEq4vszR2MkVl+jnC1b2C4pM17Ni3CVlAMnC5yVV18AI76fCikkhlmRJ6kxUxxRUesNglKmf3rdgd44qhbX+Z95s3ED5G90d42UA3fPEyvzxFqN19XU/7YygumEhon3K7WTSxDn8gcmeLDcfnrWX38zKPAcwtV2wOuIXV02qm1YYGAF5RYHMZKZdUnmeEviQBvVUtkPDy7vGF3Qoh77YsJQic6d7IhtlExVAVAGkSFQvEFUnku05Auey6vvHc9KuqAIMnwIYAiWiJ8EOzI8aNy63UA1pt6a1eKfuBTxvdcw0659wQ4kt135VJajux7nCO1uE1cm8TWvR3llkr0qNQbsFHbQYn0s9o4wW4zB4veDCKFChlSm1Jh4PqbSpgI9FHPisred4j9kDL6ieEafeB5tcJ8TOUsRmgAhIiPMtRDtfpSO/x9p7ywmPdIF+VfyfsZvR05psfM3yqYQE36BxSz5l55CK5MtHTXISLGCj/pr80O7ehgrH8z+JscCJEOYh0kTCMRIlCoSEB4nso5lczgTidwwdbLEXu59EdPA1FSderScvNAWlxn5RKPb1E/A5hUB1XZRG0Tq+hZn55ENQTt5DrCbgK9SPObQqVgHpdNhsQvteNHGnAYZKtSk2qoh/MEOMmqsXtRutj8MvLuBXfWG7LeNDvt7hoSkut8Qkvf8Yp+6n5yQW2w86uhL88f9etXX9hZGfl+hM5US8mO8yfA6vdrGRKGOkFO/QT21DbiZvOMtZQWzTgEA8qwAwvenL+vIGKpwkN5GdMmeONjQYRfyWsW39Qg3sYtoZw9P1HLcxMX3mfNQlZfZ1uH9aJww4hdMdOXH9QVNWvPIQK7T6R4dxXdvHQLiu3Cag32rnfZiarOYVMdc0QUv8kA5RtE0g6dO5agP6Dk6mXZ7WtQSqGhiYxf8IV14Gn59rWOicrk3SzKIsCQgygSyZvs1/lAA8iWNoQvk+rytWjQ6t/3ZDxsuWibqwefTLaQd5R7rPKXq6IwBpXRsU4UTSD0aFC2ASJL/dDlCKt6b2Yq0ml5HGESFUTUQZ4tyOb1s2oI0kS6eb8qyl8r+AqBDSX7hxMpgS3nV5wH09qAZfnke9pQwEf7KZ4sXh5pURrogtfiW0PIBDm85Di0/8oy/8LYoa9B9iDQkvP2MDZlZGkpkVoHl92Y+bq57SSJsqE+JiQLVe2jZJ9wf+bIWbFzdKIKIxOI99TmX11x87NoKn9d8LEdtyWMM26Q3x6/BGc/IU4FLjfvPcvqzdsPuYsZ7W2/01hdCueYMFgXM1XDboIiFgNAmKgY/M043fzL1y0MkkNVCAXogGy4G7Yz3Eg2wBLB6L/ceq+shOthEwWgb+XHP6n9CL3CxN8/UiDK+veNG8WbTprUzEJdkoUdUgz21sv1zF6sb6V1sRDAHZUYfgr6Gezl0q7daocLCeQLHJcJqtJhVvGXZf5bsSV2pxF/zcD0xtAoKcpgaTxUN8i81ecPRLBlKeiV+ocZVlPDCRFxcfh0RyGhqjEtllrcejmg9rFCM+itYGBuNkx8vgKra503ujdB/BA28w9gHCKR49bJnrNmZeVhSjj7Y/h/o5ELnOeOqZB2+QaAT/Dgv9MGM6yPoinN+F/WWxuEZ2GAqIaZK2PwVjoJcBkDQL6+wlVd/P2dt4op5xFzP68tWIris85jRX0ZkimgWIZfG/VhQHJhvNWGPccGTFP5mf548FDyioiQ6rjIwYFQ0mc1h5q+r6p7956piZ9StwzrjS6+TuaXuMou0WQnz9iIJ5I0y07jHeHZwrpBGMPiJkSyvrWfmp9tHuaRRx5JHJxceFWxj+bZOfDjhKc2dQujAJGcSl9zCbJ/21Qj9gXuaw485TqEWPIxVnlsOV+v51zxHpsEyM0d4o/gMo+u1lytmPVkKDbNG9/5+8PhVnHL2E5nk60AeMUVvJ7kIAnSFJ/jlC5tTwUBUvWBuUaKFWMm+eXpfxhaETGUQMOXbmNjcdlwaCuDWQXQKgY0pNEU121/FBHZ/rv82i+h+B2JPGfjXx9Q+EYb2p031Xcbs3VHZYeInSq8bX2gyh93R37icutU2C259zOmf3w5enuybAdoE7MrDy6pBTrvoc97b9ELYad9wOsSquhG00thxJgMWwTiIT4rxf758cghLResMqD3+h3Hegtn4npzXwB+pKRW8K1b4bQ2w8XFQ1+LdDph7PXs7AXUBLIXMlIomflBl81gO3MfmhLQxtjVqysvuIJE50wrsSl1SNU2nE6yeJBmcr6XRq39qSq07CjuOI7Ma5NwIOwfkfGta5/FXWmVkyYqmfU3hWKAHe2Tc9OL128o1IiOMvFgp/0nZB9ZvsmMY0tvxbUqZ7HLxKeIemfCS9iMtUNcXD2C91BF5fzcJFQK41vob//IZMo8oQQbsY5KDOFBCxYgRWCBs033famdTTc5LMJzultj18ZwxmF7hrtECkOSPqsvZlURewoOjDp+Q58hb9UYvenpZU3kzivhlFTJmnxOiEXc8AczgSuC9OiGlM9AKJUzfwZ1pwIJNvMs1z42mlAal/XEKPAuxfa7BhADXw0jR2B/LEavRA1uSKnrIXkkGet0vcwqLg3Hnz0J0VZams5zPVUDuQBHGD0nbhGeQFE4A3+slGjnI2atNakq3dQUqA+xIn8w16C7eSDTesvupzgCgQq/oJmiFGjDbU25zf7iZGOAcmL0+GDZsAmbUmp7Iasj/HZQII3vxnXOisgh/EEKv2Ib/wZLr/uoeEYhopWH1RdAzBgm7TP4LdJnTtt0LOs11nbzhRmwC8cXG2kaBaqmovMoird9tzvAMwxBWWa1UmA1MvfsymdJQLWZviEdLjM8ssXbIA=',
        letter: '',
        cover: 'cover-4'
    },
    {
        id: 5,
        title: 'Дюна',
        author: 'Фрэнк Герберт',
        genre: 'Фантастика',
        price: 1500,
        imageUrl: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQo7We8PI6Ne4tx57VfplyEHmWKhfzPPRCGQ66Tclw1PD8VhgRKwz3PGaqIAG6LEQZ9LLdlWJF_qxBrMcrRsnERvBPrNnPnOglz-Cz2eXNnFHzcSR8&usqp=CAc',
        letter: '',
        cover: 'cover-5'
    },
    {
        id: 6,
        title: 'Автостопом по галактике',
        author: 'Дуглас Адамс',
        genre: 'Фантастика',
        price: 1100,
        imageUrl: 'data:image/jpeg;base64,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',
        letter: '',
        cover: 'cover-6'
    }
];

let cart = [];
let selectedPaymentMethod = 'card';

function initializeStore() {
    applySavedDeviceFormat();
    renderBooks();
    updateCartUI();
}

function applySavedDeviceFormat() {
    const savedFormat = localStorage.getItem('deviceFormat');

    if (savedFormat === 'mobile') {
        document.body.classList.add('mobile-format');
    }

    updateFormatButton();
}

function toggleDeviceFormat() {
    document.body.classList.toggle('mobile-format');

    const currentFormat = document.body.classList.contains('mobile-format') ? 'mobile' : 'desktop';
    localStorage.setItem('deviceFormat', currentFormat);

    updateFormatButton();
}

function updateFormatButton() {
    const formatToggle = document.getElementById('formatToggle');

    if (!formatToggle) {
        return;
    }

    const isMobileFormat = document.body.classList.contains('mobile-format');
    formatToggle.textContent = isMobileFormat ? '💻 Компьютерный формат' : '📱 Телефонный формат';
}

function renderBooks() {
    const grid = document.getElementById('booksGrid');

    grid.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-cover ${book.cover}">
                <span class="book-cover-letter">${book.letter}</span>
                ${book.imageUrl
                    ? `<img class="book-cover-image" src="${book.imageUrl}" alt="Обложка книги ${book.title}" onerror="this.remove()">`
                    : ''
                }
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <span class="book-genre">${book.genre}</span>
                <div class="book-footer">
                    <span class="book-price">${book.price} тг</span>
                    <button class="btn-add-to-cart" onclick="addToCart(${book.id})">
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: bookId,
            title: book.title,
            price: book.price,
            quantity: 1
        });
    }

    updateCartUI();
    alert(`✅ "${book.title}" добавлена в корзину!`);
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartUI();
}

function updateQuantity(bookId, change) {
    const item = cart.find(item => item.id === bookId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(bookId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cartItems');
    const cartQty = document.getElementById('cart-qty');
    const cartTotal = document.getElementById('cart-total');
    const cartTotalFinal = document.getElementById('cart-total-final');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalQty;
    cartQty.textContent = totalQty;
    cartTotal.textContent = `${totalPrice} тг`;
    cartTotalFinal.textContent = `${totalPrice} тг`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Корзина пуста 😔<br>Добавьте книги для оформления заказа</div>';
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} тг × ${item.quantity} = ${item.price * item.quantity} тг</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">Удалить</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
}

function toggleCart() {
    const booksSection = document.getElementById('booksSection');
    const cartSection = document.getElementById('cartSection');

    booksSection.classList.toggle('active');
    cartSection.classList.toggle('active');
}

function goHome() {
    const booksSection = document.getElementById('booksSection');
    const cartSection = document.getElementById('cartSection');

    booksSection.classList.add('active');
    cartSection.classList.remove('active');
}

function openPaymentModal() {
    if (cart.length === 0) {
        alert('⚠️ Корзина пуста!');
        return;
    }

    document.getElementById('paymentModal').classList.add('active');
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('active');
    clearPaymentForm();
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;

    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    document.getElementById('cardPayment').style.display = method === 'card' ? 'block' : 'none';
    document.getElementById('cashPayment').style.display = method === 'cash' ? 'block' : 'none';
    document.getElementById('cryptoPayment').style.display = method === 'crypto' ? 'block' : 'none';
}

function clearPaymentForm() {
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
    document.getElementById('walletAddress').value = '';
}

function processPayment() {
    if (cart.length === 0) {
        alert('⚠️ Корзина пуста!');
        return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const paymentProcessor = PaymentFactory.create(selectedPaymentMethod);

    if (paymentProcessor.pay(totalPrice)) {
        closePaymentModal();
        showOrderConfirmation(paymentProcessor, totalPrice);
    }
}

function showOrderConfirmation(paymentProcessor, totalPrice) {
    const orderNumber = '#' + Math.floor(Math.random() * 900000 + 100000);
    document.getElementById('orderNumber').textContent = orderNumber;

    const confirmationItems = document.getElementById('confirmationItems');
    let itemsHTML = '';

    cart.forEach(item => {
        itemsHTML += `
            <div class="confirmation-item">
                <span>${item.title}</span>
                <span class="confirmation-item-qty">× ${item.quantity}</span>
                <span>${item.price * item.quantity} тг</span>
            </div>
        `;
    });

    itemsHTML += `<div class="confirmation-total">Итого: ${totalPrice} тг</div>`;
    confirmationItems.innerHTML = itemsHTML;

    document.getElementById('confirmationModal').classList.add('active');
}

function finishOrder() {
    cart = [];
    updateCartUI();

    document.getElementById('booksSection').classList.add('active');
    document.getElementById('cartSection').classList.remove('active');
    document.getElementById('confirmationModal').classList.remove('active');
    document.getElementById('paymentModal').classList.remove('active');

    clearPaymentForm();
}

window.addEventListener('load', initializeStore);
