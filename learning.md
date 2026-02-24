# user ragister

# from user prospective
 1. from fill up
 2. click register button

#  from developer prospective
   1. Destructuring from data (eg: fullname email password)
   2. validation of form data(eg: ALL fields are required )
   3. Cheek email from database (eg: must be unique)
   4. hash the password
   5. send token and store it to forntend (either in localhost or in cookies)
   6. store it to data base 
   7. send msg... (https status code , main-for now)
            -200 ("sucess response")  
            - 201 ("new data created")        
            -400 ("bad request")
            -404 ("not found")
            -500("internal server error")