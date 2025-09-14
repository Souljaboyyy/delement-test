export default class formPost{
    constructor(url) {
        this.url = url;
    }

    async postData(data){
        try {
            const response = await fetch(this.url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json", 
                },
                body: JSON.stringify(data)
            });

            if(!response.ok){
                throw new Error(`HTTP error status: ${response.status}`);
            }

            const result = await response.json();
            return {
                success: true,
                data: result,
                message: "Data sended",
            };
        } catch (error){
            return {
                success: false,
                error: error.message,
                message: "Произошла ошибка при отправке формы",
            };
        }
    }
}